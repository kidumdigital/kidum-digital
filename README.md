# kidum.digital – live site

- `public/` – the static site served on kidum.digital (single page, hash routes `#paid-advertising`, `#about` …).
- `api/lead.js` – lead form endpoint: bot checks → Supabase `leads` (backup, always) → CRM webhook (if `CRM_WEBHOOK_URL` is set).
- `api/keepalive.js` – daily cron so the free Supabase project is not paused.
- `supabase/migrations/` – database schema (Supabase project `kidum-digital`, Frankfurt). The lead secret hash is inserted by hand, never committed.
- `vercel.json` – redirects from old WordPress URLs, headers, cron.
- `legacy-next/` – the earlier Next.js draft, kept for the planned rebuild. Not deployed.

Secrets live only in Vercel env: `LEAD_TOKEN_SECRET`, `LEAD_DB_SECRET`, `SUPABASE_URL`, `SUPABASE_KEY`, `CRM_WEBHOOK_URL`, `CRM_WEBHOOK_TOKEN`, `CRON_SECRET`.

## Pages, URLs and SEO (build step)
- Edit the site in `src/index.html` (template) and `public/*.js` (content). **Do not edit `public/*.html` by hand** – they are generated.
- Build: `node scripts/og.cjs` (share images, only when titles change) then `node scripts/build.cjs`
  (needs Playwright + Chromium: `NODE_PATH=$(npm root -g)` if Playwright is installed globally). It prints `syntax ok`.
- The build renders every route and writes `public/index.html`, `public/services/<slug>.html`, `public/about.html`,
  legal pages, `thank-you.html` (noindex), `404.html`, plus `sitemap.xml` and `llms-full.txt`.
- Titles and descriptions per page: `src/seo.json` ([SEO title, SEO description, share title, share description]). Share images: `scripts/og.cjs` -> `public/og/*.jpg`. `llms.txt` is built from `src/llms.md` + all FAQs. IndexNow: `api/indexnow.js` (weekly cron). JSON-LD (Organization, WebSite, Service, FAQPage, Breadcrumbs) is built in `scripts/build.cjs`.
- URLs: `/services/paid-advertising|website-building|crm-automation|ai-agents|seo|social-media`, `/about`, `/privacy`, `/terms`, `/cookies`, `/a11y-statement`.
  Old `#hash` links are converted in the browser; old WordPress URLs are 308-redirected in `vercel.json`.
- New-lead alerts (`api/lead.js`): Vercel env `NTFY_TOPIC` (push), `CALLMEBOT_PHONE` + `CALLMEBOT_KEY` (WhatsApp), `RESEND_API_KEY` + `NOTIFY_EMAIL` (e-mail).

## Guides hub (/guides)
- Articles live in `src/guides/`: one `<slug>.html` body per guide + its entry in `guides.json` (title, SEO title, description, summary bullets, FAQ, service, date; add `updated` when you revise).
- `scripts/guides.cjs` (run by the build) writes `public/guides/*.html`, `public/guides.html` and `public/guides/feed.xml`, and adds them to the sitemap, llms.txt, llms-full.txt and IndexNow.
- Service pages show related guides automatically (matched by `service`).
- The shared CSS/JS of the main pages is written to `public/assets/app.<hash>.css|js` (cached for a year).
