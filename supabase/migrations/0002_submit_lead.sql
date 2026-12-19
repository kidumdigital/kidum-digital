-- The site's /api/lead function is the only writer. It must present LEAD_DB_SECRET (only its sha256 is stored here).
create schema if not exists private;
revoke all on schema private from anon, authenticated, public;
create table if not exists private.app_secret(k text primary key, sha text not null);
-- the secret hash is inserted separately (not committed)

create or replace function public.submit_lead(p jsonb, secret text)
returns jsonb language plpgsql security definer set search_path = public, private as $$
declare v_id uuid; n_ip int; n_all int; ph text;
begin
  if encode(sha256(convert_to(coalesce(secret,''),'UTF8')),'hex') is distinct from (select sha from private.app_secret where k='lead') then
    return jsonb_build_object('ok',false,'error','auth');
  end if;
  ph := regexp_replace(coalesce(p->>'phone',''),'[^0-9+]','','g');
  if length(trim(coalesce(p->>'name',''))) < 2 or length(regexp_replace(ph,'\D','','g')) < 9 then
    return jsonb_build_object('ok',false,'error','invalid');
  end if;
  select count(*) into n_ip from leads where ip_hash = p->>'ip_hash' and created_at > now() - interval '10 minutes';
  select count(*) into n_all from leads where created_at > now() - interval '1 hour';
  if n_ip >= 3 or n_all >= 60 then
    return jsonb_build_object('ok',false,'error','rate');
  end if;
  insert into leads(name, phone, email, business, services, budget, source_page, referrer,
      utm_source, utm_medium, utm_campaign, utm_term, utm_content, click_ids, ip_hash)
  values (left(trim(p->>'name'),80), left(ph,20), nullif(left(p->>'email',120),''), left(p->>'business',120),
      (select array_agg(left(x,60)) from jsonb_array_elements_text(coalesce(p->'services','[]'::jsonb)) x),
      nullif(left(p->>'budget',60),''), left(p->>'page',200), left(p->>'referrer',300),
      left(p->'utm'->>'utm_source',200), left(p->'utm'->>'utm_medium',200), left(p->'utm'->>'utm_campaign',200),
      left(p->'utm'->>'utm_term',200), left(p->'utm'->>'utm_content',200),
      jsonb_strip_nulls(jsonb_build_object('gclid',p->'utm'->>'gclid','fbclid',p->'utm'->>'fbclid','ttclid',p->'utm'->>'ttclid')),
      left(p->>'ip_hash',64))
  returning id into v_id;
  return jsonb_build_object('ok',true,'id',v_id);
end $$;

create or replace function public.set_lead_crm_status(p_id uuid, p_status text, secret text)
returns void language plpgsql security definer set search_path = public, private as $$
begin
  if encode(sha256(convert_to(coalesce(secret,''),'UTF8')),'hex') = (select sha from private.app_secret where k='lead') then
    update leads set crm_status = left(p_status,40) where id = p_id;
  end if;
end $$;

create or replace function public.ping() returns int language sql stable set search_path = '' as $$ select 1 $$;

revoke all on function public.submit_lead(jsonb,text) from public, authenticated;
revoke all on function public.set_lead_crm_status(uuid,text,text) from public, authenticated;
grant execute on function public.submit_lead(jsonb,text) to anon;
grant execute on function public.set_lead_crm_status(uuid,text,text) to anon;
grant execute on function public.ping() to anon;
comment on function public.submit_lead(jsonb,text) is 'Called only by the Vercel /api/lead function with LEAD_DB_SECRET. Rate limited per IP and globally.';
