-- Result of the new-lead alerts (push / WhatsApp / e-mail), e.g. "ntfy:200 wa:skip mail:skip"
alter table public.leads add column if not exists notify text;

create or replace function public.set_lead_notify(p_id uuid, p_result text, secret text)
 returns void language plpgsql security definer
 set search_path to 'public', 'private'
as $$
begin
  if encode(sha256(convert_to(coalesce(secret,''),'UTF8')),'hex') = (select sha from private.app_secret where k='lead') then
    update leads set notify = left(p_result, 300) where id = p_id;
  end if;
end $$;
revoke all on function public.set_lead_notify(uuid, text, text) from public, authenticated;
grant execute on function public.set_lead_notify(uuid, text, text) to anon;
