// Daily cron (vercel.json) so the free Supabase project is never paused for inactivity.
export default async function handler(req, res) {
  if (process.env.CRON_SECRET && req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) return res.status(401).end();
  try {
    const r = await fetch(`${process.env.SUPABASE_URL}/rest/v1/rpc/ping`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', apikey: process.env.SUPABASE_KEY, Authorization: `Bearer ${process.env.SUPABASE_KEY}` }, body: '{}',
    });
    return res.status(200).json({ ok: r.ok });
  } catch (e) { return res.status(500).json({ ok: false }); }
}
