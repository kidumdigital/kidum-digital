// IndexNow: tells Bing (and through it ChatGPT search / Copilot), Yandex, Naver, Seznam and others
// which pages exist or changed, so they are crawled within hours instead of weeks.
// Runs from a Vercel cron (weekly) with CRON_SECRET, and after deploys via the same call.
import URLS from './_urls.js';
const KEY = '14b62b3d131ae1eb9af674540aa1dfc8';
const HOST = 'kidum.digital';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!process.env.CRON_SECRET || req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) return res.status(401).json({ ok: false });
  try {
    const urlList = URLS; // written by scripts/build.cjs (same list as sitemap.xml)
    if (!urlList.length) return res.status(500).json({ ok: false, error: 'no urls' });
    const r = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
      signal: AbortSignal.timeout(8000),
    });
    return res.status(200).json({ ok: r.status < 300, status: r.status, urls: urlList.length });
  } catch (e) {
    console.error('indexnow error', e.message);
    return res.status(502).json({ ok: false });
  }
}
