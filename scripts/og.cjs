#!/usr/bin/env node
/* Share images (WhatsApp, Facebook, Instagram DMs, X, LinkedIn, Telegram...): public/og/<key>.jpg, 1200x630.
   JPEG under ~250 KB so WhatsApp always shows the preview. Run before build.cjs when the texts change. */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const OUT = path.join(__dirname, '..', 'public', 'og');
const STATS = [['2017', 'פעילים מאז'], ['6', 'תחומי מומחיות'], ['48', 'שעות מרעיון לאוויר']];
const P = {
  home: { k: 'סוכנות שיווק דיגיטלי', t: 'מדברים רק <u>תוצאות.</u>', s: 'קמפיינים · אתרים · CRM · סוכני AI · SEO · סושיאל', chips: STATS, big: 1 },
  'paid-advertising': { k: 'קידום ממומן', t: 'כל שקל צריך<br><u>להחזיר את עצמו.</u>', s: 'קמפיינים שמביאים לקוחות, לא קליקים', chips: ['Google', 'Meta', 'TikTok', 'LinkedIn', 'YouTube'] },
  'website-building': { k: 'בניית אתרים', t: 'אתר שעובד<br><u>בשבילכם 24/7.</u>', s: 'תדמית · חנויות · דפי נחיתה · קוד מותאם', chips: ['מהיר', 'נגיש', 'מותאם לנייד', 'בנוי למכירות'] },
  'crm-automation': { k: 'CRM ואוטומציות', t: 'אף ליד<br><u>לא הולך לאיבוד.</u>', s: 'כל הפניות במקום אחד, תזכורות והודעות אוטומטיות', chips: ['לידים', 'וואטסאפ', 'תזכורות', 'דוחות'] },
  'ai-agents': { k: 'סוכני AI', t: 'תשובה לכל פנייה<br><u>תוך שניות.</u>', s: 'סוכן AI שעונה בעברית טבעית, 24/7', chips: ['WhatsApp', 'אתר', 'Instagram', 'Messenger'] },
  seo: { k: 'קידום אורגני · SEO · GEO', t: 'ראשונים בגוגל<br><u>ובתשובות של ה-AI.</u>', s: 'Google · ChatGPT · Gemini · Claude · Perplexity', chips: ['SEO טכני', 'תוכן', 'קידום מקומי', 'GEO'] },
  'social-media': { k: 'סושיאל ותוכן', t: 'תוכן שאנשים<br><u>עוצרים בשבילו.</u>', s: 'ניהול רשתות · רילס · ימי צילום · עיצוב', chips: ['Instagram', 'Facebook', 'TikTok', 'LinkedIn'] },
  about: { k: 'מי אנחנו', t: 'אנחנו לא רועשים.<br><u>המספרים כן.</u>', s: 'סוכנות שיווק דיגיטלי, שיטה אחת, תוצאות בכל ערוץ', chips: STATS }
};
const BOLT = '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>';
const iso = t => t.split(' · ').map(x => `<bdi>${x}</bdi>`).join(' · ');
const chip = c => Array.isArray(c) ? `<div class="st"><b>${c[0]}</b><span>${c[1]}</span></div>` : `<span class="ch">${c}</span>`;
const html = p => `<!doctype html><html dir="rtl" lang="he"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;800;900&family=Poppins:wght@600;700&display=swap" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}html{overflow:hidden}::-webkit-scrollbar{display:none}
body{width:1200px;height:630px;overflow:hidden;position:relative;font-family:Heebo,sans-serif;color:#fff;background:#070a12}
.bg{position:absolute;inset:0;background:
 radial-gradient(520px 420px at 14% 62%,rgba(20,220,200,.38),transparent 70%),
 radial-gradient(620px 460px at 96% -10%,rgba(99,102,241,.32),transparent 70%),
 radial-gradient(500px 380px at 70% 120%,rgba(20,220,200,.16),transparent 70%),
 linear-gradient(160deg,#0b1020 0%,#070a12 55%,#05070d 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:48px 48px;-webkit-mask-image:radial-gradient(900px 520px at 30% 55%,#000 30%,transparent 80%)}
.ring{position:absolute;left:-40px;top:95px;width:440px;height:440px;border-radius:50%;border:1.5px solid rgba(20,220,200,.22);box-shadow:0 0 80px rgba(20,220,200,.18) inset}
.ring.r2{left:30px;top:165px;width:300px;height:300px;border-color:rgba(20,220,200,.35)}
.bolt{position:absolute;left:92px;top:150px;width:260px;height:330px;filter:drop-shadow(0 0 28px rgba(20,220,200,.9)) drop-shadow(0 0 90px rgba(20,220,200,.55))}
.spark{position:absolute;width:6px;height:6px;border-radius:50%;background:#7ff7ea;box-shadow:0 0 14px 4px rgba(20,220,200,.8)}
.brand{position:absolute;right:72px;top:56px;display:flex;align-items:center;gap:14px;direction:ltr}
.brand b{font:700 36px Poppins,sans-serif;letter-spacing:-.5px}.brand b i{font-style:normal;color:#14DCC8}
.kick{position:absolute;right:72px;top:132px;display:flex;align-items:center;gap:10px;padding:9px 20px 9px 18px;border-radius:999px;background:rgba(20,220,200,.12);border:1px solid rgba(20,220,200,.45);font:600 25px Heebo;color:#9ff8ee}
.kick svg{width:20px;height:24px;fill:#14DCC8}
h1{position:absolute;right:72px;top:${p.big ? 196 : 200}px;width:720px;text-align:right;font-weight:900;font-size:${p.big ? 100 : 84}px;line-height:1.04;letter-spacing:-1.5px;text-shadow:0 6px 40px rgba(0,0,0,.5)}
h1 u{text-decoration:none;background:linear-gradient(90deg,#7ff7ea,#14DCC8 60%,#0fb5a4);-webkit-background-clip:text;background-clip:text;color:transparent;position:relative}
.sub{position:absolute;right:72px;top:${p.big ? 418 : 418}px;width:720px;text-align:right;font:500 29px Heebo;color:#c9d3df}
.row{position:absolute;right:72px;bottom:50px;display:flex;gap:12px;flex-direction:row}
.ch{padding:10px 20px;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);font:600 23px Heebo;color:#e8eef5}
.st{display:flex;flex-direction:column;align-items:flex-end;padding:8px 22px;border-right:2px solid rgba(20,220,200,.6)}
.st b{font:700 40px Poppins;color:#14DCC8;line-height:1}.st span{font:500 19px Heebo;color:#aeb8c5;margin-top:4px}
.url{position:absolute;left:72px;bottom:56px;font:600 24px Poppins;color:#8fa0b3;direction:ltr;letter-spacing:.5px}.url i{font-style:normal;color:#14DCC8}
.bar{position:absolute;left:0;right:0;bottom:0;height:8px;background:linear-gradient(90deg,#14DCC8,#6366f1 50%,#14DCC8)}
</style></head><body><div class="bg"></div><div class="grid"></div><div class="ring"></div><div class="ring r2"></div>
<svg class="bolt" viewBox="3 1 17 22" fill="#14DCC8">${BOLT}</svg>
<i class="spark" style="left:380px;top:170px"></i><i class="spark" style="left:70px;top:420px;transform:scale(.7)"></i><i class="spark" style="left:330px;top:500px;transform:scale(.5)"></i>
<div class="brand"><b>Kidum <i>Digital</i></b></div>
<div class="kick"><svg viewBox="3 1 17 22">${BOLT}</svg>${iso(p.k)}</div>
<h1>${p.t}</h1><p class="sub">${iso(p.s)}</p>
<div class="row">${p.chips.map(chip).join('')}</div>
<div class="url">kidum<i>.</i>digital</div><div class="bar"></div></body></html>`;
/* home: real client result screenshot + horizontal logo */
const homeHtml = img => `<!doctype html><html dir="rtl" lang="he"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@500;800;900&family=Poppins:wght@600;700&display=swap" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}html{overflow:hidden}
body{width:1200px;height:630px;position:relative;overflow:hidden;font-family:Heebo,sans-serif;color:#fff;background:
 radial-gradient(600px 420px at 20% 50%,rgba(20,220,200,.30),transparent 70%),radial-gradient(500px 380px at 100% 0,rgba(99,102,241,.30),transparent 70%),linear-gradient(160deg,#0b1020,#05070d)}
.shot{position:absolute;left:40px;top:88px;width:700px;border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px rgba(255,255,255,.15),0 30px 80px rgba(0,0,0,.6),0 0 90px rgba(20,220,200,.35);transform:perspective(1400px) rotateY(6deg)}
.shot img{display:block;width:100%}
.side{position:absolute;right:48px;top:0;bottom:0;width:390px;display:flex;flex-direction:column;justify-content:center;align-items:flex-end;text-align:right}
.logo{display:flex;align-items:center;gap:12px;direction:ltr;margin-bottom:34px}
.logo svg{width:44px;height:56px;fill:#14DCC8;filter:drop-shadow(0 0 14px rgba(20,220,200,.9))}
.logo b{font:700 46px Poppins,sans-serif;letter-spacing:-.5px;white-space:nowrap}.logo b i{font-style:normal;color:#14DCC8}
h1{font-weight:900;font-size:66px;line-height:1.02;letter-spacing:-1px}
h1 u{text-decoration:none;background:linear-gradient(90deg,#7ff7ea,#14DCC8);-webkit-background-clip:text;background-clip:text;color:transparent}
p{margin-top:22px;font:500 25px Heebo;color:#c9d3df;line-height:1.35}
p b{color:#14DCC8;font-weight:800}
.url{position:absolute;right:48px;bottom:38px;font:600 22px Poppins;color:#8fa0b3;direction:ltr}.url i{font-style:normal;color:#14DCC8}
.bar{position:absolute;left:0;right:0;bottom:0;height:8px;background:linear-gradient(90deg,#14DCC8,#6366f1 50%,#14DCC8)}
</style></head><body><div class="shot"><img src="${img}"></div>
<div class="side"><div class="logo"><svg viewBox="3 1 17 22">${BOLT}</svg><b>Kidum <i>Digital</i></b></div>
<h1>מדברים רק<br><u>תוצאות.</u></h1><p><b>₪225,665</b> הכנסות בחודשיים<br>לחנות אונליין של לקוח</p></div>
<div class="url">kidum<i>.</i>digital</div><div class="bar"></div></body></html>`;
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  for (const f of fs.readdirSync(OUT)) if (f.endsWith('.png')) fs.unlinkSync(path.join(OUT, f));
  const br = await chromium.launch(), pg = await br.newPage({ viewport: { width: 1200, height: 630 } });
  const shot = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '..', 'src', 'assets', 'og-home-result.png')).toString('base64');
  for (const [k, p] of Object.entries(P)) {
    await pg.setContent(k === 'home' ? homeHtml(shot) : html(p), { waitUntil: 'networkidle' });
    await pg.evaluate(() => document.fonts.ready);
    const f = path.join(OUT, k + '.jpg');
    await pg.screenshot({ path: f, type: 'jpeg', quality: 88 });
    console.log('og', k, Math.round(fs.statSync(f).size / 1024) + ' KB');
  }
  await br.close();
})();
