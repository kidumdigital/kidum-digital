-- Leads from the kidum.digital site form. Also the base table for the future CRM.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 80),
  phone text not null check (char_length(phone) between 9 and 20),
  email text check (char_length(email) <= 120),
  business text check (char_length(business) <= 120),
  services text[],
  budget text check (char_length(budget) <= 60),
  message text check (char_length(message) <= 2000),
  source_page text check (char_length(source_page) <= 200),
  referrer text check (char_length(referrer) <= 300),
  utm_source text, utm_medium text, utm_campaign text, utm_term text, utm_content text,
  click_ids jsonb,
  ip_hash text,
  crm_status text,
  status text not null default 'new'
);
comment on table public.leads is 'Leads from the kidum.digital website form. Written only through submit_lead().';
alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
create index if not exists leads_ip_time on public.leads(ip_hash, created_at desc);
create index if not exists leads_created on public.leads(created_at desc);
