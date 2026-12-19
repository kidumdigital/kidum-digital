# kidum.digital – live site

- `public/` – the static site served on kidum.digital (single page, hash routes `#paid-advertising`, `#about` …).
- `api/lead.js` – lead form endpoint: bot checks → Supabase `leads` (backup, always) → CRM webhook (if `CRM_WEBHOOK_URL` is set).
- `api/keepalive.js` – daily cron so the free Supabase project is not paused.
- `supabase/migrations/` – database schema (Supabase project `kidum-digital`, Frankfurt). The lead secret hash is inserted by hand, never committed.
- `vercel.json` – redirects from old WordPress URLs, headers, cron.
- `legacy-next/` – the earlier Next.js draft, kept for the planned rebuild. Not deployed.

Secrets live only in Vercel env: `LEAD_TOKEN_SECRET`, `LEAD_DB_SECRET`, `SUPABASE_URL`, `SUPABASE_KEY`, `CRM_WEBHOOK_URL`, `CRM_WEBHOOK_TOKEN`, `CRON_SECRET`.
