#!/usr/bin/env node
/* Generates per-page share images (public/og/<key>.png, 1200x630) in the style of og.png. Run before build.cjs. */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const OUT = path.join(__dirname, '..', 'public', 'og');
const P = {
  'paid-advertising': ['קידום ממומן', 'גוגל · מטא · טיקטוק · לינקדאין · יוטיוב'],
  'website-building': ['בניית אתרים', 'תדמית · חנויות · דפי נחיתה · קוד מותאם'],
  'crm-automation': ['CRM ואוטומציות', 'כל הלידים במקום אחד · אף פנייה לא הולכת לאיבוד'],
  'ai-agents': ['סוכני AI', 'וואטסאפ · אתר · אינסטגרם · 24/7 בעברית'],
  'seo': ['קידום אורגני', 'SEO בגוגל · GEO במנועי AI'],
  'social-media': ['סושיאל ותוכן', 'ניהול רשתות · רילס · ימי צילום'],
  'about': ['מי אנחנו', 'סוכנות שיווק דיגיטלי מאז 2017']
};
const BOLT = '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>';
const html = (t, s) => `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;800&family=Poppins:wght@600&display=swap" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:radial-gradient(800px 500px at 20% 55%,#0e2a2e 0,#0B0F1A 60%);font-family:Heebo,sans-serif;color:#fff;position:relative;overflow:hidden}
.pat{position:absolute;inset:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90' viewBox='0 0 90 90'%3E%3Cpath d='M47 20 38 32h7l-1 8 9-12h-7z' fill='%2314DCC8' opacity='.09'/%3E%3C/svg%3E")}
.bolt{position:absolute;left:150px;top:175px;width:230px;height:280px;filter:drop-shadow(0 0 40px rgba(20,220,200,.55))}
.brand{position:absolute;right:90px;top:72px;font:600 44px Poppins,sans-serif;direction:ltr}.brand b{color:#14DCC8;font-weight:600}
h1{position:absolute;right:90px;top:180px;width:640px;font-weight:800;font-size:${t.length > 10 ? 96 : 118}px;line-height:1.05;text-align:right}
h1 i{display:block;width:120px;height:10px;border-radius:6px;background:#14DCC8;margin:34px 0 0 auto}
p{position:absolute;right:90px;bottom:78px;font-size:34px;color:#c9d1db}</style></head><body><div class="pat"></div>
<svg class="bolt" viewBox="3 1 17 22" fill="#14DCC8">${BOLT}</svg><div class="brand">Kidum <b>Digital</b></div><h1>${t}<i></i></h1><p>${s}</p></body></html>`;
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const br = await chromium.launch(), pg = await br.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [k, [t, s]] of Object.entries(P)) {
    await pg.setContent(html(t, s), { waitUntil: 'networkidle' });
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(OUT, k + '.png') });
    console.log('og', k);
  }
  await br.close();
})();
