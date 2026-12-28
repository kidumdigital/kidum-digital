/* Builds the guides hub (/guides and /guides/<slug>) from src/guides/.
   Light standalone pages (no SPA): fast, full HTML, Article + FAQ + Breadcrumb schema.
   Called from build.cjs; returns the list of guides for sitemap / llms / IndexNow. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), PUB = path.join(ROOT, 'public'), DIR = path.join(ROOT, 'src', 'guides');
const SITE = 'https://kidum.digital';
const SVC = { 'paid-advertising': 'קידום ממומן', 'website-building': 'בניית אתרים', 'crm-automation': 'CRM ואוטומציות', 'ai-agents': 'סוכני AI', 'seo': 'קידום אורגני SEO ו-GEO', 'social-media': 'סושיאל ותוכן' };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const txt = h => String(h).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const heDate = d => new Date(d + 'T12:00:00Z').toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const BOLT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 1.5L4 14h7l-1.5 8.5L20 9.5h-7z"/></svg>';
const AUTHOR = { '@type': 'Person', '@id': SITE + '/about#barak', name: 'ברק לוי', alternateName: 'Barak Levi', jobTitle: 'מייסד ומנכ״ל Kidum Digital', url: SITE + '/about', worksFor: { '@id': SITE + '/#org' } };
const PUBLISHER = { '@type': 'Organization', '@id': SITE + '/#org', name: 'Kidum Digital', alternateName: 'קידום דיגיטל', url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/icon-512.png', width: 512, height: 512 }, sameAs: ['https://www.instagram.com/kidum.digital/'] };

const CSS = `:root{--ink:#0B0F1A;--teal:#12D8C8;--deep:#00897f;--paper:#F4F7F8;--mute:#525c69;--line:#e6eaee}
*{box-sizing:border-box;min-width:0}html{scroll-padding-top:84px}
body{margin:0;background:#fff;color:var(--ink);font:18px/1.75 Heebo,Arial,sans-serif;overflow-x:clip}
a{color:var(--deep)}a:hover{color:var(--ink)}
:focus-visible{outline:3px solid var(--teal);outline-offset:2px}
.skip{position:fixed;top:-60px;right:16px;z-index:9;background:var(--ink);color:#fff;padding:10px 16px;border-radius:10px}.skip:focus{top:12px}
header{position:sticky;top:0;z-index:5;background:#ffffffee;backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.bar{max-width:1180px;margin:0 auto;display:flex;align-items:center;gap:22px;padding:12px 20px}
.logo{display:inline-flex;align-items:center;gap:6px;font:700 22px Poppins,Heebo,sans-serif;color:var(--ink);text-decoration:none;direction:ltr}
.logo svg{width:16px;height:16px;fill:var(--teal)}.logo b{color:var(--deep);font-weight:600}
nav{display:flex;gap:18px;margin-inline-start:auto;font-size:16px}nav a{color:var(--ink);text-decoration:none;opacity:.85}nav a:hover,nav a[aria-current]{opacity:1;color:var(--deep)}
.cta{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 22px;white-space:nowrap;border-radius:999px;background:var(--teal);color:var(--ink);font-weight:700;text-decoration:none;font-size:16px}
.cta svg{width:14px;height:14px;fill:currentColor}.cta:hover{background:#0fc4b5;color:var(--ink)}
@media(max-width:760px){nav .hide-m{display:none}.bar{gap:12px}.cta{padding:0 16px}}
main{max-width:760px;margin:0 auto;padding:34px 20px 60px}
.crumb{font-size:14px;color:var(--mute)}.crumb a{color:var(--mute)}
h1{font-size:clamp(32px,5vw,46px);line-height:1.12;margin:14px 0 14px;font-weight:800}
h2{font-size:clamp(24px,3.4vw,30px);line-height:1.2;margin:46px 0 12px;font-weight:800}
h3{font-size:21px;margin:28px 0 8px}
.meta{display:flex;flex-wrap:wrap;gap:6px 16px;color:var(--mute);font-size:15px;margin-bottom:24px}
.tldr{background:var(--paper);border-radius:20px;padding:20px 24px;margin:22px 0 10px;border-inline-start:5px solid var(--teal)}
.tldr strong{display:block;margin-bottom:6px}.tldr ul{margin:0;padding-inline-start:20px}
li{margin-bottom:8px}
details{border-bottom:1px solid var(--line);padding:14px 0}summary{cursor:pointer;font-weight:700;font-size:19px}details p{margin:10px 0 0;color:#2b3340}
.box{margin:48px 0 0;background:var(--ink);color:#fff;border-radius:24px;padding:28px}
.box h2{margin:0 0 8px;color:#fff}.box p{color:#c7cfda;margin:0 0 18px}
#lead{scroll-margin-top:84px}
.calc{display:grid;gap:14px;margin:24px 0;padding:22px;border-radius:20px;background:var(--paper);border:1px solid #e3e8ee}
@media(min-width:700px){.calc{grid-template-columns:1fr 1fr}}
.cf{display:grid;gap:6px}.cf>span:first-child{font-weight:700;color:var(--ink)}.cf small{color:var(--mute);font-size:13px}
.ci{display:flex;align-items:center;gap:8px}.ci input{flex:1;min-width:0;font:inherit;font-size:16px;min-height:48px;padding:0 14px;border-radius:12px;border:1px solid #cfd8e3;background:#fff;color:var(--ink)}
.ci input:focus{outline:2px solid var(--teal);outline-offset:1px}.ci em{font-style:normal;color:var(--mute);min-width:3.5em}
.cres{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0}@media(min-width:700px){.cres{grid-template-columns:repeat(4,1fr)}}
.cres div{background:var(--ink);color:#fff;border-radius:16px;padding:16px;display:grid;gap:4px}.cres span{color:#c7cfda;font-size:14px}.cres b{font-size:1.5rem}.cres b.neg{color:#ffb4a8}
.cmsg{font-weight:700;color:var(--ink);min-height:1.5em}
.calcl{display:grid;gap:4px;margin:18px 0 0;padding:16px 20px;border-radius:18px;background:var(--ink);color:#fff;text-decoration:none}.calcl span{color:#c7cfda}.calcl:hover b{color:var(--teal)}
.lf{display:grid;gap:10px;margin:0 0 14px}.lf label{display:grid;gap:4px;font-size:14px;color:#c7cfda}
.lf input{font:inherit;font-size:16px;min-height:48px;padding:0 14px;border-radius:12px;border:1px solid #ffffff33;background:#ffffff12;color:#fff}
.lf input:focus{outline:2px solid var(--teal);outline-offset:1px}.lf .hp{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}
.lf button{justify-self:start;border:0;cursor:pointer;font-family:inherit}.lf .err{min-height:20px;margin:0;color:#ffb4a8;font-size:14px}.lf .err a{color:#fff}
.lf small{color:#9aa6b6;font-size:13px}.lf small a{color:#c7cfda}
@media(min-width:700px){.lf .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}}
.mid{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin:32px 0;padding:18px 20px;border-radius:18px;background:var(--paper);border:1px solid var(--line,#e3e8ee);border-inline-start:4px solid var(--teal)}
.mid p{margin:0;font-weight:700;color:var(--ink)}.mid span{display:block;font-weight:400;color:var(--mute);font-size:15px}
.mbar{display:none}
@media(max-width:760px){.mbar{display:flex;position:fixed;inset:auto 0 0 0;z-index:50;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#fffffff2;border-top:1px solid #e3e8ee;box-shadow:0 -6px 20px #0b1b2b14}
.mbar a{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;min-height:46px;border-radius:999px;font-weight:700;text-decoration:none;font-size:15px}
.mbar .w{background:#25D366;color:#fff}.mbar .c{background:var(--ink);color:#fff}.mbar .f{background:var(--teal);color:var(--ink)}
body.hasbar{padding-bottom:76px}.ck:not([hidden])~.mbar{display:none}}
.box .row{display:flex;flex-wrap:wrap;gap:12px}.box .ghost{display:inline-flex;align-items:center;min-height:46px;padding:0 20px;border-radius:999px;border:1px solid #ffffff44;color:#fff;text-decoration:none}
.author{display:flex;gap:16px;align-items:center;margin-top:36px;padding:20px;border:1px solid var(--line);border-radius:20px}
.author .av{flex:none;width:56px;height:56px;border-radius:50%;background:var(--ink);display:grid;place-items:center}.author .av svg{width:22px;fill:var(--teal)}
.author p{margin:0;font-size:16px;color:var(--mute)}.author b{color:var(--ink)}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin-top:18px}
.card{display:block;padding:22px;border-radius:20px;background:var(--paper);color:var(--ink);text-decoration:none;transition:transform .2s}
.card:hover{transform:translateY(-3px);color:var(--ink)}.card small{color:var(--deep);font-weight:700;font-size:14px}.card h3{margin:6px 0 8px;font-size:20px;line-height:1.3}.card p{margin:0;color:var(--mute);font-size:16px;line-height:1.6}
.wide{max-width:1180px}
pre{background:var(--ink);color:#e6f7f5;border-radius:16px;padding:16px 18px;overflow-x:auto;font:14px/1.6 ui-monospace,Menlo,Consolas,monospace;text-align:left}
html{scroll-behavior:smooth}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
.topics{display:block;margin:26px 0 8px;padding:22px;border-radius:24px;background:var(--paper)}.topics p{margin:0 0 14px;font-weight:700;font-size:18px}
.tp{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}@media(min-width:900px){.tp{grid-template-columns:repeat(4,1fr)}}@media(max-width:420px){.topics{padding:16px}.tp a{padding:10px 12px;gap:8px}.tp b{font-size:16px}.tp i{width:30px;height:30px;font-size:16px}}
.tp a{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px;padding:12px 16px;border-radius:16px;background:#fff;border:1px solid var(--line);color:var(--ink);text-decoration:none;transition:border-color .2s,transform .2s}
.tp a:hover{border-color:var(--teal);transform:translateY(-2px);color:var(--ink)}.tp b{display:block;font-size:17px;line-height:1.3}.tp small{color:var(--mute);font-size:14px}
.tp i{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--teal);color:var(--ink);font-style:normal;font-weight:800;font-size:18px}
.sec{scroll-margin-top:84px}.sh{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 16px;margin-top:46px}.sh h2{margin:0}.sh h2 small{font-size:15px;font-weight:500;color:var(--mute);margin-inline-start:6px}.up{font-size:15px}
.sec:target .sh h2{color:var(--deep)}
footer{background:var(--ink);color:#c7cfda;padding:36px 20px;font-size:15px}
footer .in{max-width:1180px;margin:0 auto;display:flex;flex-wrap:wrap;gap:12px 26px;justify-content:space-between}footer a{color:#fff}
footer ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px 18px}
.ck{position:fixed;inset-inline:16px;bottom:16px;z-index:8;max-width:560px;margin-inline-start:auto;background:#fff;color:var(--ink);border-radius:16px;box-shadow:0 20px 50px -20px #0B0F1A88,0 0 0 1px var(--line);padding:14px 16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:15px}
.ck[hidden]{display:none}.ck span{flex:1 1 220px}.ck button{min-height:40px;padding:0 16px;border-radius:999px;border:0;background:var(--ink);color:#fff;font:700 15px Heebo,sans-serif;cursor:pointer}.ck button+button{background:var(--paper);color:var(--ink)}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}`;

function shell({ title, desc, url, og, ld, body, active, extra = '' }) {
  return `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="he" href="${url}"><link rel="alternate" hreflang="x-default" href="${url}">
<link rel="alternate" type="application/rss+xml" title="מדריכים | Kidum Digital" href="${SITE}/guides/feed.xml">
<link rel="alternate" type="text/plain" title="LLM summary" href="/llms.txt">
<meta property="og:type" content="${active === 'article' ? 'article' : 'website'}"><meta property="og:locale" content="he_IL"><meta property="og:site_name" content="Kidum Digital">
<meta property="og:title" content="${esc(title.split(' | ')[0])}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title.split(' | ')[0])}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${og}">
<meta name="author" content="ברק לוי, Kidum Digital">
<meta name="theme-color" content="#0B0F1A">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700;800&family=Poppins:wght@600;700&display=swap" rel="stylesheet">
<style>${CSS}</style>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script>
</head>
<body>
<a class="skip" href="#main">דלגו לתוכן</a>
<header><div class="bar">
<a class="logo" href="/" aria-label="Kidum Digital, לעמוד הבית">Kidum${BOLT}<b>Digital</b></a>
<nav aria-label="ראשי"><a class="hide-m" href="/#services">שירותים</a><a href="/guides"${active ? ' aria-current="page"' : ''}>מדריכים</a><a class="hide-m" href="/about">מי אנחנו</a></nav>
<a class="cta" href="/#contact">${BOLT}בואו נדבר</a>
</div></header>
<main id="main">
${body}
</main>
<footer><div class="in">
<span>© 2017–${new Date().getFullYear()} Kidum Digital · סוכנות שיווק דיגיטלי · <a href="tel:+972772313548">077-2313548</a> · <a href="https://wa.me/972509092293" rel="noopener">וואטסאפ</a></span>
<ul><li><a href="/services/paid-advertising">קידום ממומן</a></li><li><a href="/services/website-building">בניית אתרים</a></li><li><a href="/services/crm-automation">CRM</a></li><li><a href="/services/ai-agents">סוכני AI</a></li><li><a href="/services/seo">SEO ו-GEO</a></li><li><a href="/privacy">פרטיות</a></li><li><a href="/cookies">עוגיות</a></li><li><a href="/a11y-statement">הצהרת נגישות</a></li></ul>
</div></footer>
<div class="ck" id="ck" role="region" aria-label="הודעת עוגיות" hidden><span>אנחנו משתמשים בעוגיות כדי לשפר את האתר ולמדוד קמפיינים. <a href="/cookies">פרטים</a></span><button type="button" data-v="all">אישור</button><button type="button" data-v="necessary">רק הכרחיות</button></div>
<script>(function(){var c=document.getElementById('ck'),v=null;try{v=localStorage.getItem('kd_ck')}catch(e){}if(!v)c.hidden=false;c.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;try{localStorage.setItem('kd_ck',b.dataset.v)}catch(e){}c.remove();dispatchEvent(new CustomEvent('kd:consent',{detail:b.dataset.v}))})})();</script>
${extra}
<script src="/track.js" defer></script>
</body>
</html>
`;
}

/* .md guides: header lines (key: value, * summary, ? question / = answer), a line with ---, then a light markdown body */
function inl(t) { return t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>'); }
function md(body) {
  const pre = [];
  body = body.replace(/^```\n([\s\S]*?)\n```$/gm, (_, c) => `\u0000${pre.push(c) - 1}\u0000`);
  return mdBlocks(body).replace(/<p>\u0000(\d+)\u0000<\/p>/g, (_, i) => `<pre dir="ltr"><code>${esc(pre[i])}</code></pre>`);
}
function mdBlocks(body) {
  return body.trim().split(/\n\s*\n/).map(b => {
    const L = b.split('\n').map(x => x.trim()).filter(Boolean);
    if (L[0].startsWith('### ')) return `<h3>${inl(L[0].slice(4))}</h3>` + (L.length > 1 ? mdBlocks(L.slice(1).join('\n')) : '');
    if (L[0].startsWith('## ')) return `<h2>${inl(L[0].slice(3))}</h2>` + (L.length > 1 ? mdBlocks(L.slice(1).join('\n')) : '');
    if (L.every(x => x.startsWith('- '))) return '<ul>' + L.map(x => `<li>${inl(x.slice(2))}</li>`).join('') + '</ul>';
    if (L.every(x => /^\d+\. /.test(x))) return '<ol>' + L.map(x => `<li>${inl(x.replace(/^\d+\. /, ''))}</li>`).join('') + '</ol>';
    return `<p>${inl(L.join(' '))}</p>`;
  }).join('\n');
}
function readMd(file) {
  const raw = fs.readFileSync(file, 'utf8'), i = raw.indexOf('\n---\n');
  if (i < 0) throw new Error('missing --- in ' + file);
  const g = { slug: path.basename(file, '.md'), tldr: [], faq: [] };
  for (const line of raw.slice(0, i).split('\n').map(x => x.trim()).filter(Boolean)) {
    if (line.startsWith('* ')) g.tldr.push(line.slice(2));
    else if (line.startsWith('? ')) g.faq.push([line.slice(2), '']);
    else if (line.startsWith('= ')) g.faq[g.faq.length - 1][1] = line.slice(2);
    else { const m = line.match(/^(\w+):\s*(.*)$/); if (!m) throw new Error('bad header line in ' + file + ': ' + line); g[m[1]] = m[2]; }
  }
  for (const k of ['title', 'seo', 'desc', 'service', 'date']) if (!g[k]) throw new Error(`missing ${k} in ${file}`);
  if (!SVC[g.service]) throw new Error('unknown service in ' + file);
  if (g.tldr.length < 3 || g.faq.length < 2 || g.faq.some(f => !f[1])) throw new Error('summary/faq incomplete in ' + file);
  g.html = md(raw.slice(i + 5));
  return g;
}
function loadAll() {
  const list = JSON.parse(fs.readFileSync(path.join(DIR, 'guides.json'), 'utf8'));
  for (const g of list) g.html = fs.readFileSync(path.join(DIR, g.slug + '.html'), 'utf8').trim();
  for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.md')).sort()) list.push(readMd(path.join(DIR, f)));
  const seen = new Set(); for (const g of list) { if (seen.has(g.slug)) throw new Error('duplicate slug ' + g.slug); seen.add(g.slug); }
  return list;
}

const TOPICS = Object.fromEntries(Object.entries(SVC).flatMap(([k, v]) => k === 'seo' ? [[k, 'קידום אורגני SEO'], ['geo', 'קידום במנועי AI (GEO)']] : [[k, v]]));
const tkey = g => (g.topic && TOPICS[g.topic]) ? g.topic : g.service;
const card = g => `<a class="card" href="/guides/${g.slug}"><small>${esc(TOPICS[tkey(g)])}</small><h3>${esc(g.title)}</h3><p>${esc(g.desc)}</p></a>`;
const ogOf = g => SITE + (fs.existsSync(path.join(PUB, 'og', g.service + '.jpg')) ? `/og/${g.service}.jpg` : '/og.png');

module.exports = buildGuides;
module.exports.loadAll = loadAll;
const WA_NUM = '972509092293';
const SVCK = { 'paid-advertising': 'ads', 'website-building': 'web', 'social-media': 'soc', seo: 'seo', 'ai-agents': 'ai', 'crm-automation': 'crm' };
const waGuide = g => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(`היי, קראתי את המדריך "${g.title}" באתר ואשמח לשיחה`)}`;
function midCta(html, g) {
  const box = `<div class="mid"><p>רוצים שנבדוק את זה אצלכם?<span>שיחת ייעוץ חינם, בלי התחייבות.</span></p><a class="cta" href="#lead">${BOLT}לשיחה חינם</a></div>`;
  let n = 0;
  return html.replace(/<h2[ >]/g, m => (++n === 3 ? box + '\n' + m : m));
}
const leadBox = g => `<aside class="box" id="lead" aria-labelledby="lead-h"><h2 id="lead-h">רוצים שנעשה את זה בשבילכם?</h2><p>השאירו פרטים לשיחת ייעוץ חינם של 20 דקות: נבין את העסק, נבדוק מה המצב היום, ונגיד בכנות מה כדאי לעשות קודם. בלי התחייבות.</p>
<form data-clarity-mask="true" class="lf" id="lf" novalidate data-svc="${esc(SVC[g.service])}" data-page="guides/${g.slug}" data-k="${SVCK[g.service]||''}"><div class="g3"><label>שם מלא<input id="lf-n" name="name" autocomplete="name" required></label><label>טלפון<input id="lf-p" name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label><label>שם העסק<input id="lf-b" name="business" autocomplete="organization" required></label></div>
<label class="hp" aria-hidden="true">אל תמלאו<input id="lf-hp" tabindex="-1" autocomplete="off"></label>
<button class="cta" type="submit">${BOLT}חזרו אליי</button><p class="err" id="lf-e" role="alert"></p><small>נחזור אליכם בשעות הפעילות, בדרך כלל עוד באותו יום. הפרטים נשמרים לפי <a href="/privacy">מדיניות הפרטיות</a>.</small></form>
<div class="row"><a class="ghost" data-ev="whatsapp_click" href="${waGuide(g)}" rel="noopener">מעדיפים וואטסאפ?</a><a class="ghost" href="/services/${g.service}">על שירות ${esc(SVC[g.service])}</a></div></aside>`;
const MBAR = g => `<div class="mbar" aria-label="יצירת קשר"><a class="w" data-ev="whatsapp_click" href="${waGuide(g)}" rel="noopener">וואטסאפ</a><a class="c" data-ev="phone_click" href="tel:+972772313548">התקשרו</a><a class="f" href="#lead">השאירו פרטים</a></div>`;
const LEADJS = `<script>(function(){var f=document.getElementById('lf');if(!f)return;document.body.classList.add('hasbar');var tok=null,t0=0,busy=false,E=document.getElementById('lf-e');
function v(i){return (document.getElementById(i).value||'').trim()}
function getTok(){if(tok)return;tok='…';t0=Date.now();fetch('/api/lead?t=1').then(function(r){return r.json()}).then(function(j){tok=j.tok||null}).catch(function(){tok=null})}
f.addEventListener('focusin',getTok);f.addEventListener('pointerdown',getTok);
function utm(){var q=new URLSearchParams(location.search),o={};['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid','ttclid'].forEach(function(k){var x=q.get(k);try{if(x)sessionStorage.setItem('kd_'+k,x);else x=sessionStorage.getItem('kd_'+k)}catch(e){}if(x)o[k]=x});return o}utm();
function wa(d){return 'https://wa.me/${WA_NUM}?text='+encodeURIComponent('היי, השארתי פרטים באתר:\\nשם: '+d.name+'\\nטלפון: '+d.phone+'\\nעסק: '+d.business)}
f.addEventListener('submit',async function(e){e.preventDefault();if(busy)return;E.textContent='';
var d={name:v('lf-n'),phone:v('lf-p').replace(/[^\\d+]/g,''),business:v('lf-b'),services:[f.dataset.svc],page:f.dataset.page,referrer:document.referrer||'',utm:utm(),hp:v('lf-hp'),ts:new Date().toISOString()};
if(d.name.length<2){E.textContent='נא למלא שם מלא.';document.getElementById('lf-n').focus();return}
if(d.phone.replace(/\\D/g,'').length<9){E.textContent='נא למלא מספר טלפון תקין.';document.getElementById('lf-p').focus();return}
if(!d.business){E.textContent='נא למלא את שם העסק.';document.getElementById('lf-b').focus();return}
try{sessionStorage.setItem('kd_name',d.name);sessionStorage.setItem('kd_svc',f.dataset.k||'')}catch(e){}
if(d.hp){location.href='/thank-you';return}
busy=true;var b=f.querySelector('button'),t=b.innerHTML;b.disabled=true;b.textContent='שולחים...';
if(!tok||tok==='…'){getTok();await new Promise(function(r){setTimeout(r,1500)})}
var wait=2600-(Date.now()-t0);if(wait>0)await new Promise(function(r){setTimeout(r,wait)});d.tok=tok;d.el=t0?Date.now()-t0:0;
try{var r=await fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d),keepalive:true});if(!r.ok)throw 0;location.href='/thank-you'}
catch(x){E.innerHTML='משהו השתבש בשליחה. <a href="'+wa(d)+'" rel="noopener">שלחו לנו את הפרטים בוואטסאפ</a> או התקשרו 077-2313548.';busy=false;b.disabled=false;b.innerHTML=t}});
document.addEventListener('click',function(e){var a=e.target.closest('[data-ev]');if(!a)return;try{if(window.gtag)gtag('event',a.dataset.ev,{page_path:location.pathname});if(window.dataLayer)dataLayer.push({event:a.dataset.ev})}catch(x){}});
})();</script>`;

function buildCalc(out) {
  const g = { slug: 'ad-budget-calculator', service: 'paid-advertising', title: 'מחשבון תקציב פרסום' };
  const url = `${SITE}/guides/${g.slug}`, today = new Date().toISOString().slice(0, 10);
  const desc = 'מחשבון חינמי: כמה לידים ותקציב פרסום חודשי צריך כדי להגיע למספר הלקוחות שאתם רוצים, כמה יעלה כל לקוח, והאם הקמפיין ירוויח.';
  const faq = [
    ['מאיפה לוקחים את העלות לליד?', 'מהדוחות בחשבון המודעות (גוגל או מטא), מקמפיינים קודמים, או מהערכה שקיבלתם. אם אין לכם נתון, התחילו בהערכה זהירה ובדקו אותה אחרי שבועיים או שלושה של קמפיין.'],
    ['למה אחוז הסגירה כל כך חשוב?', 'כי הוא קובע כמה לידים צריך בשביל כל לקוח. שיפור באחוז הסגירה, למשל בזכות מענה מהיר יותר, מוריד את העלות ללקוח בלי להגדיל את התקציב.'],
    ['האם התוצאה היא הבטחה?', 'לא. זה חישוב לפי המספרים שהזנתם. העלות לליד משתנה לפי תחום, אזור, עונה, איכות המודעות ודף הנחיתה.']
  ];
  const fld = (id, label, val, hint, suf) => `<label class="cf"><span>${label}</span><span class="ci"><input id="${id}" type="number" inputmode="decimal" min="0" step="any" value="${val}">${suf ? `<em>${suf}</em>` : ''}</span><small>${hint}</small></label>`;
  const body = `<nav class="crumb" aria-label="פירורי לחם"><a href="/">ראשי</a> / <a href="/guides">מדריכים</a> / <span aria-current="page">${g.title}</span></nav>
<article>
<h1>מחשבון תקציב פרסום: כמה צריך להשקיע כדי לקבל לקוחות?</h1>
<p>מזינים כמה לקוחות רוצים בחודש, ומקבלים כמה לידים צריך, איזה תקציב פרסום זה דורש, כמה יעלה כל לקוח, והאם זה משתלם. <strong>המספרים שמופיעים הם דוגמה בלבד:</strong> שנו אותם לפי העסק שלכם.</p>
<form class="calc" id="calc" onsubmit="return false">
${fld('c-cust', 'כמה לקוחות חדשים אתם רוצים בחודש?', 10, 'המטרה החודשית שלכם.', 'לקוחות')}
${fld('c-close', 'מכל 100 לידים, כמה הופכים ללקוחות?', 20, 'אחוז הסגירה. בדקו ב-CRM או העריכו לפי הניסיון.', '%')}
${fld('c-cpl', 'כמה עולה ליד אחד?', 80, 'מהדוחות בחשבון המודעות, או הערכה.', '₪')}
${fld('c-profit', 'כמה רווח נשאר לכם מלקוח ממוצע?', 1500, 'רווח, לא מחזור: אחרי עלויות ישירות.', '₪')}
</form>
<div class="cres" id="cres" aria-live="polite">
<div><span>לידים בחודש</span><b id="r-leads">-</b></div>
<div><span>תקציב פרסום חודשי</span><b id="r-budget">-</b></div>
<div><span>עלות לכל לקוח</span><b id="r-cac">-</b></div>
<div><span>רווח אחרי הפרסום</span><b id="r-net">-</b></div>
</div>
<p class="cmsg" id="cmsg"></p>
<h2>איך לקרוא את התוצאה</h2>
<ul><li><strong>עלות לכל לקוח</strong> היא עלות הליד חלקי אחוז הסגירה. כל עוד היא נמוכה מהרווח מלקוח, הפרסום משתלם.</li><li><strong>רווח אחרי הפרסום</strong> הוא הרווח מכל הלקוחות, פחות תקציב הפרסום. הוא לא כולל דמי ניהול ועלויות נוספות.</li><li>אם התוצאה שלילית, יש שלוש דרכים לשפר: להוריד את העלות לליד, לשפר את אחוז הסגירה, או להגדיל את הרווח מלקוח.</li></ul>
<p>עוד על המדדים ב<a href="/guides/ad-metrics-roas-cpa">מדריך ל-ROAS, CPA ו-CPL</a>, ועל קביעת תקציב ב<a href="/guides/ad-budget">מדריך לתקציב פרסום</a>. אחוז הסגירה תלוי מאוד במהירות התגובה, ראו <a href="/guides/lead-response-time">מדריך לזמן תגובה ללידים</a>.</p>
<h2>שאלות נפוצות</h2>
${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
</article>
${leadBox(g).replace('רוצים שנעשה את זה בשבילכם?', 'רוצים לדעת אם המספרים האלה ריאליים בתחום שלכם?')}`;
  const js = `<script>(function(){var $=function(i){return document.getElementById(i)},nf=new Intl.NumberFormat('he-IL',{maximumFractionDigits:0});
function n(i){var v=parseFloat($(i).value);return isFinite(v)&&v>=0?v:0}
function ils(v){return (v<0?'-':'')+'₪'+nf.format(Math.abs(Math.round(v)))}
function calc(){var c=n('c-cust'),cl=n('c-close')/100,cpl=n('c-cpl'),pr=n('c-profit'),m=$('cmsg');
if(!c||!cl||cl>1){['r-leads','r-budget','r-cac','r-net'].forEach(function(i){$(i).textContent='-'});m.textContent=cl>1?'אחוז הסגירה צריך להיות בין 1 ל-100.':'מלאו את כל השדות.';return}
var leads=Math.ceil(c/cl),bud=leads*cpl,cac=cpl/cl,net=c*pr-bud;
$('r-leads').textContent=nf.format(leads);$('r-budget').textContent=ils(bud);$('r-cac').textContent=ils(cac);$('r-net').textContent=ils(net);
$('r-net').className=net<0?'neg':'';
m.textContent=!pr?'':net>=0?'לפי המספרים האלה הפרסום משתלם: כל לקוח עולה '+ils(cac)+' ומשאיר '+ils(pr)+' רווח.':'לפי המספרים האלה הפרסום מפסיד: כל לקוח עולה '+ils(cac)+', יותר מהרווח ממנו. כדאי לשפר את אחוז הסגירה או את העלות לליד.'}
document.getElementById('calc').addEventListener('input',calc);calc()})();</script>`;
  const ld = [
    { '@type': 'WebApplication', '@id': url + '#app', name: g.title, url, description: desc, inLanguage: 'he-IL', applicationCategory: 'BusinessApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: 'ILS' }, publisher: PUBLISHER },
    { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', itemListElement: [['ראשי', '/'], ['מדריכים', '/guides'], [g.title, '/guides/' + g.slug]].map(([nm, u], i) => ({ '@type': 'ListItem', position: i + 1, name: nm, item: SITE + u })) }
  ];
  fs.writeFileSync(path.join(PUB, 'guides', g.slug + '.html'), shell({ title: 'מחשבון תקציב פרסום: כמה לידים ותקציב צריך כדי לקבל לקוחות | Kidum Digital', desc, url, og: SITE + '/og/home.jpg', ld, body, active: 'article', extra: MBAR(g) + LEADJS + js }));
  out.push({ route: '/guides/' + g.slug, url, title: g.title, desc, date: '2026-12-28', updated: today, text: desc + '\n\nנוסחה: לידים = לקוחות רצויים / אחוז סגירה. תקציב = לידים × עלות לליד. עלות ללקוח = עלות לליד / אחוז סגירה. רווח אחרי פרסום = לקוחות × רווח מלקוח − תקציב.\n\n' + faq.map(([q, a]) => q + ' ' + a).join('\n'), faq });
}
function buildGuides() {
  const list = loadAll();
  fs.mkdirSync(path.join(PUB, 'guides'), { recursive: true });
  const out = [];
  for (const g of list) {
    const html = g.html;
    const upd = g.updated || g.date, url = `${SITE}/guides/${g.slug}`, words = txt(html).split(' ').length, mins = Math.max(3, Math.round(words / 200));
    const related = list.filter(x => x.slug !== g.slug).sort((a, b) => (b.service === g.service) - (a.service === g.service)).slice(0, 3);
    const body = `<nav class="crumb" aria-label="פירורי לחם"><a href="/">ראשי</a> / <a href="/guides">מדריכים</a> / <span aria-current="page">${esc(g.title)}</span></nav>
<article>
<h1>${esc(g.title)}</h1>
<div class="meta"><span>מאת <a href="/about">ברק לוי</a>, Kidum Digital</span><span>עודכן: <time datetime="${upd}">${heDate(upd)}</time></span><span>${mins} דקות קריאה</span></div>
<div class="tldr"><strong>בקצרה</strong><ul>${g.tldr.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
${g.service === 'paid-advertising' ? '<a class="calcl" href="/guides/ad-budget-calculator"><b>מחשבון תקציב פרסום</b><span>בדקו כמה לידים ותקציב צריך כדי להגיע למספר הלקוחות שאתם רוצים ←</span></a>' : ''}
${midCta(html, g)}
<h2>שאלות נפוצות</h2>
${g.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
</article>
${leadBox(g)}
<div class="author"><div class="av">${BOLT}</div><p><b>ברק לוי</b>, מייסד ומנכ״ל Kidum Digital. מנהל קמפיינים, אתרים ומערכות CRM לעסקים בישראל מאז 2017. <a href="/about">עוד עלינו</a></p></div>
<h2>מדריכים נוספים</h2>
<div class="cards">${related.map(card).join('')}</div>`;
    const ld = [
      { '@type': 'Article', '@id': url + '#article', headline: g.title, description: g.desc, inLanguage: 'he-IL', url, mainEntityOfPage: url, image: ogOf(g), datePublished: g.date, dateModified: upd, wordCount: words,
        author: AUTHOR, publisher: PUBLISHER, about: { '@id': `${SITE}/services/${g.service}#service` }, isPartOf: { '@id': SITE + '/guides#collection' } },
      { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [['ראשי', '/'], ['מדריכים', '/guides'], [g.title, '/guides/' + g.slug]].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) },
      AUTHOR
    ];
    fs.writeFileSync(path.join(PUB, 'guides', g.slug + '.html'), shell({ title: g.seo, desc: g.desc, url, og: ogOf(g), ld, body, active: 'article', extra: MBAR(g) + LEADJS }));
    out.push({ route: '/guides/' + g.slug, url, title: g.title, desc: g.desc, date: g.date, updated: upd, text: `${g.tldr.join('\n')}\n\n${txt(html.replace(/<\/(p|li|h2|h3)>/g, '\n'))}\n\n${g.faq.map(([q, a]) => q + ' ' + a).join('\n')}`, faq: g.faq });
  }
  buildCalc(out);
  const iurl = SITE + '/guides', idesc = 'מדריכים מעשיים בעברית על קמפיינים ממומנים, בניית אתרים, CRM, בוטים של AI וקידום אורגני ב-Google וב-ChatGPT, מהצוות של Kidum Digital.';
  fs.writeFileSync(path.join(PUB, 'guides.html'), shell({ title: 'מדריכים לשיווק דיגיטלי: קמפיינים, אתרים, CRM, AI ו-SEO | Kidum Digital', desc: idesc, url: iurl, og: SITE + '/og/home.jpg', active: 'index',
    ld: [{ '@type': 'CollectionPage', '@id': iurl + '#collection', url: iurl, name: 'מדריכים לשיווק דיגיטלי', description: idesc, inLanguage: 'he-IL', isPartOf: { '@id': SITE + '/#website' }, publisher: PUBLISHER,
      mainEntity: { '@type': 'ItemList', itemListElement: out.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: g.url, name: g.title })) } },
      { '@type': 'BreadcrumbList', itemListElement: [['ראשי', '/'], ['מדריכים', '/guides']].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) }],
    body: `<div class="wide" id="top" style="margin:0 auto"><nav class="crumb" aria-label="פירורי לחם"><a href="/">ראשי</a> / <span aria-current="page">מדריכים</span></nav>
<h1>מדריכים לשיווק דיגיטלי</h1><p style="color:var(--mute);max-width:62ch">תשובות ישירות לשאלות שבעלי עסקים שואלים אותנו כל שבוע: כמה עולה קמפיין, איך בוחרים סוכנות, מה זה CRM, ואיך מופיעים בגוגל וב-ChatGPT. בלי מילים גדולות, עם דוגמאות אמיתיות.</p>
<a class="calcl" href="/guides/ad-budget-calculator"><b>חדש: מחשבון תקציב פרסום</b><span>כמה לידים ותקציב צריך כדי לקבל את מספר הלקוחות שאתם רוצים? ←</span></a>
<nav class="topics" aria-labelledby="tp-h"><p id="tp-h">בחרו נושא, ונקפוץ ישר למדריכים שלו:</p><div class="tp">${Object.entries(TOPICS).filter(([k]) => list.some(g => tkey(g) === k)).map(([k, n]) => `<a href="#${k}"><span><b>${esc(n)}</b><small>${list.filter(g => tkey(g) === k).length} מדריכים</small></span><i aria-hidden="true">↓</i></a>`).join('')}</div></nav>
${Object.entries(TOPICS).filter(([k]) => list.some(g => tkey(g) === k)).map(([k, n]) => `<section id="${k}" class="sec"><div class="sh"><h2>${esc(n)} <small>${list.filter(g => tkey(g) === k).length} מדריכים</small></h2><a href="#top" class="up">לכל הנושאים ↑</a></div><div class="cards">${list.filter(g => tkey(g) === k).map(card).join('')}</div></section>`).join('\n')}
<aside class="box" aria-label="שיחת ייעוץ"><h2>יש לכם שאלה שלא מופיעה כאן?</h2><p>שלחו לנו הודעה, ונענה בעצמנו. אם השאלה חוזרת, היא תהפוך למדריך הבא.</p><div class="row"><a class="cta" href="/#contact">${BOLT}בואו נדבר</a><a class="ghost" href="https://wa.me/972509092293" rel="noopener">וואטסאפ</a></div></aside></div>`.replace('<main', '<main')
  }).replace('<main id="main">', '<main id="main" class="wide" style="max-width:1180px">'));
  const rfc = d => new Date(d + 'T08:00:00Z').toUTCString();
  fs.writeFileSync(path.join(PUB, 'guides', 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n<title>מדריכים | Kidum Digital</title>\n<link>${iurl}</link>\n<atom:link href="${iurl}/feed.xml" rel="self" type="application/rss+xml"/>\n<description>${esc(idesc)}</description>\n<language>he-IL</language>\n` +
    out.slice().sort((a, b) => b.date.localeCompare(a.date)).map(g => `<item><title>${esc(g.title)}</title><link>${g.url}</link><guid>${g.url}</guid><pubDate>${rfc(g.date)}</pubDate><description>${esc(g.desc)}</description></item>`).join('\n') + '\n</channel>\n</rss>\n');
  return { index: { route: '/guides', url: iurl, title: 'מדריכים לשיווק דיגיטלי', desc: idesc }, guides: out };
}
