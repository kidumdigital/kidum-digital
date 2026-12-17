# kidum.digital – live site

- `public/` – the static site served on kidum.digital (single page, hash routes `#paid-advertising`, `#about` …).
  - `public/<client>/` – preserved client digital business cards from the old WordPress site
    (snapshots, cleaned: the malicious injected script and all tracking/CRM plugins were removed).
- `api/lead.js` – lead form endpoint: bot checks → Supabase `leads` (backup, always) → CRM webhook (if `CRM_WEBHOOK_URL` is set).
- `api/keepalive.js` – daily cron so the free Supabase project is not paused.
- `vercel.json` – redirects from old WordPress URLs, headers, cron.
- `legacy-next/` – the earlier Next.js draft, kept for the planned rebuild. Not deployed.

Secrets live only in Vercel env: `LEAD_TOKEN_SECRET`, `LEAD_DB_SECRET`, `SUPABASE_URL`, `SUPABASE_KEY`, `CRM_WEBHOOK_URL`, `CRM_WEBHOOK_TOKEN`, `CRON_SECRET`.
