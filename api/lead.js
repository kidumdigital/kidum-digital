// Lead endpoint for the site form.
//   GET  /api/lead?t=1  -> short-lived signed token (the form asks for it when the visitor starts typing)
//   POST /api/lead      -> validates, blocks bots, saves to Supabase (always), forwards to the CRM (if set)
//
// Vercel env (server only, never in the frontend):
//   LEAD_TOKEN_SECRET   random string, signs form tokens + hashes IPs
//   LEAD_DB_SECRET      shared secret checked inside the submit_lead() database function
//   SUPABASE_URL        https://<ref>.supabase.co
//   SUPABASE_KEY        publishable key (can only call submit_lead with the secret above)
//   CRM_WEBHOOK_URL     optional: Pix Digital / own CRM incoming-lead URL
//   CRM_WEBHOOK_TOKEN   optional: Bearer token for the CRM
import crypto from 'node:crypto';

const MIN_FILL_MS = 2500;          // humans need at least a few seconds to fill 3 fields
const TOKEN_MAX_AGE_MS = 6 * 3600e3;
const ALLOWED_HOSTS = /(^|\.)kidum\.digital$|\.vercel\.app$/;

const s = (v, n = 200) => String(v ?? '').replace(/[\u0000-\u001f\u2066-\u2069]/g, ' ').trim().slice(0, n);
const hmac = (x) => crypto.createHmac('sha256', process.env.LEAD_TOKEN_SECRET || '').update(String(x)).digest('hex');

function makeToken() {
  const ts = Date.now();
  const nonce = crypto.randomBytes(6).toString('hex');
  return `${ts}.${nonce}.${hmac(ts + '.' + nonce).slice(0, 32)}`;
}
function tokenAge(tok) {
  const [ts, nonce, sig] = String(tok || '').split('.');
  if (!ts || !nonce || !sig) return -1;
  const good = hmac(ts + '.' + nonce).slice(0, 32);
  if (sig.length !== good.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return -1;
  return Date.now() - Number(ts);
}
function hostOf(u) { try { return new URL(u).hostname; } catch { return ''; } }

// A "fake success" for bots: they get 200 and learn nothing, nothing is stored.
const fake = (res) => res.status(200).json({ ok: true });

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!process.env.LEAD_TOKEN_SECRET) return res.status(500).json({ ok: false, error: 'not configured' });

  if (req.method === 'GET') return res.status(200).json({ tok: makeToken() });
  if (req.method !== 'POST') return res.status(405).json({ ok: false });

  // 1. must come from our own pages
  const origin = hostOf(req.headers.origin || req.headers.referer || '');
  if (!ALLOWED_HOSTS.test(origin)) return res.status(403).json({ ok: false });

  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = null; } }
  if (!b || typeof b !== 'object' || JSON.stringify(b).length > 6000) return res.status(400).json({ ok: false });

  // 2. honeypot field (hidden from people, bots fill it)
  if (b.hp) return fake(res);
  // 3. signed token from this site, not too old, and the form took a human amount of time
  const age = tokenAge(b.tok);
  if (age < MIN_FILL_MS || age > TOKEN_MAX_AGE_MS) return res.status(400).json({ ok: false, error: 'token' });
  if (Number(b.el) > 0 && Number(b.el) < MIN_FILL_MS) return fake(res);

  const lead = {
    name: s(b.name, 80),
    phone: s(b.phone, 20).replace(/[^\d+]/g, ''),
    business: s(b.business, 120),
    email: s(b.email, 120),
    services: Array.isArray(b.services) ? b.services.slice(0, 12).map((x) => s(x, 60)) : [],
    budget: s(b.budget, 60),
    page: s(b.page, 80),
    referrer: s(b.referrer, 300),
    utm: Object.fromEntries(Object.entries(b.utm && typeof b.utm === 'object' ? b.utm : {}).slice(0, 10).map(([k, v]) => [s(k, 30), s(v, 200)])),
  };
  // 4. content checks: real-looking name/phone, no links in text fields
  const digits = lead.phone.replace(/\D/g, '');
  const hasLink = /https?:|www\.|<|>|\[url/i;
  if (lead.name.length < 2 || digits.length < 9 || digits.length > 13 || !lead.business) return res.status(400).json({ ok: false, error: 'invalid' });
  if (hasLink.test(lead.name) || hasLink.test(lead.business)) return fake(res);
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) lead.email = '';

  // 5. save (the database also rate-limits per IP and overall)
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const ip_hash = hmac('ip:' + ip).slice(0, 40);
  let id = null, saved = false;
  try {
    const r = await fetch(`${process.env.SUPABASE_URL}/rest/v1/rpc/submit_lead`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: process.env.SUPABASE_KEY, Authorization: `Bearer ${process.env.SUPABASE_KEY}` },
      body: JSON.stringify({ p: { ...lead, ip_hash }, secret: process.env.LEAD_DB_SECRET }),
    });
    const j = await r.json().catch(() => ({}));
    if (j && j.error === 'rate') return res.status(429).json({ ok: false, error: 'rate' });
    if (j && j.ok) { saved = true; id = j.id; }
    else console.error('lead save failed', r.status, j && j.error);
  } catch (e) { console.error('lead save error', e.message); }

  // 6. forward to the CRM
  let forwarded = false;
  if (process.env.CRM_WEBHOOK_URL) {
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (process.env.CRM_WEBHOOK_TOKEN) headers.Authorization = `Bearer ${process.env.CRM_WEBHOOK_TOKEN}`;
      const r = await fetch(process.env.CRM_WEBHOOK_URL, {
        method: 'POST', headers,
        body: JSON.stringify({ ...lead, source: 'kidum.digital', received_at: new Date().toISOString() }),
      });
      forwarded = r.ok;
    } catch (e) { console.error('crm error', e.message); }
    if (saved && id) {
      await fetch(`${process.env.SUPABASE_URL}/rest/v1/rpc/set_lead_crm_status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: process.env.SUPABASE_KEY, Authorization: `Bearer ${process.env.SUPABASE_KEY}` },
        body: JSON.stringify({ p_id: id, p_status: forwarded ? 'sent' : 'failed', secret: process.env.LEAD_DB_SECRET }),
      }).catch(() => {});
    }
  }

  if (!saved && !forwarded) return res.status(502).json({ ok: false });
  return res.status(200).json({ ok: true });
}
