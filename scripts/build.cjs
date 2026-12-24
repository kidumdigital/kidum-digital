#!/usr/bin/env node
/* Builds the static site in public/ from src/index.html.
   Every route gets its own pre-rendered HTML file (real URL, own <title>, description,
   canonical, Open Graph and JSON-LD), so Google and AI crawlers see full content without JS.
   Usage: node scripts/build.cjs        (needs Playwright + Chromium) */
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..'), PUB = path.join(ROOT, 'public'), SRC = path.join(ROOT, 'src');
const SITE = 'https://kidum.digital';
const GUIDES = JSON.parse(fs.readFileSync(path.join(SRC, 'guides', 'guides.json'), 'utf8'));
/* related guides on service pages: injected as data, rendered by the app */
const TPL = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8').replace('</head>', `<script>window.KD_GUIDES=${JSON.stringify(GUIDES.map(g => ({ u: g.slug, s: g.service, t: g.title, d: g.desc }))).replace(/</g, '\\u003c')};</script>\n</head>`);
const META = JSON.parse(fs.readFileSync(path.join(SRC, 'seo.json'), 'utf8'));
const TODAY = new Date().toISOString().slice(0, 10);
const SL = { ads: 'paid-advertising', web: 'website-building', crm: 'crm-automation', ai: 'ai-agents', seo: 'seo', soc: 'social-media' };
const LEGAL = ['privacy', 'terms', 'cookies', 'a11y-statement'];
const ROUTES = ['/', ...Object.values(SL).map(s => '/services/' + s), '/about', ...LEGAL.map(l => '/' + l), '/thank-you', '/404'];
const NOINDEX = new Set(['/thank-you', '/404']);
/* containers the app fills with innerHTML= on load: pre-filled so their text/links are in the HTML */
const PREFILL = ['mega', 'mbody', 'fSvc', 'social', 'exgrid', 'rgrid', 'proj', 'moreProj', 'inds', 'vals', 'faqList', 'tabs', 'panel', 'stkd', 'rsteps', 'vsel', 'vq'];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const txt = h => String(h).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/[\u2066-\u2069]/g, '').replace(/\s+/g, ' ').trim();

/* ---------- local server: public/ files, everything else -> template ---------- */
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.txt': 'text/plain', '.xml': 'application/xml', '.jpg': 'image/jpeg' };
function serve() {
  return new Promise(res => {
    const srv = http.createServer((q, r) => {
      const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
      const f = path.join(PUB, u);
      if (path.extname(u) && f.startsWith(PUB) && fs.existsSync(f) && fs.statSync(f).isFile()) {
        r.writeHead(200, { 'content-type': TYPES[path.extname(u)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); return;
      }
      if (u.startsWith('/api/')) { r.writeHead(404); r.end(); return; }
      r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(TPL);
    });
    srv.listen(0, '127.0.0.1', () => res(srv));
  });
}

/* ---------- structured data ---------- */
const ORG = {
  '@type': ['Organization', 'ProfessionalService'], '@id': SITE + '/#org',
  name: 'Kidum Digital', alternateName: ['קידום דיגיטל', 'Kidum Digital - סוכנות שיווק דיגיטלי'],
  url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/icon-512.png', width: 512, height: 512 }, image: SITE + '/og.png',
  description: 'סוכנות שיווק דיגיטלי מישראל, פעילה מאז 2017: קידום ממומן, בניית אתרים, CRM ואוטומציות, סוכני AI, קידום אורגני (SEO ו-GEO) וניהול סושיאל.',
  foundingDate: '2017', founder: { '@id': SITE + '/about#barak' },
  telephone: '+972-77-231-3548', areaServed: { '@type': 'Country', name: 'Israel' }, address: { '@type': 'PostalAddress', addressCountry: 'IL' },
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', telephone: '+972-77-231-3548', availableLanguage: ['he', 'en'], hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:00', closes: '20:00' } },
                 { '@type': 'ContactPoint', contactType: 'customer support', telephone: '+972-50-909-2293', url: 'https://wa.me/972509092293', availableLanguage: ['he'] }],
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:00', closes: '20:00' },
  sameAs: ['https://www.instagram.com/kidum.digital/'],
  slogan: 'מדברים רק תוצאות', brand: { '@type': 'Brand', name: 'Kidum Digital', slogan: 'תוצאות במהירות הברק' },
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'שירותי שיווק דיגיטלי', itemListElement: [['קידום ממומן', 'paid-advertising'], ['בניית אתרים', 'website-building'], ['CRM ואוטומציות', 'crm-automation'], ['סוכני AI ובוט וואטסאפ', 'ai-agents'], ['קידום אורגני SEO ו-GEO', 'seo'], ['ניהול סושיאל ותוכן', 'social-media']]
    .map(([n, s]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, url: SITE + '/services/' + s, '@id': SITE + '/services/' + s + '#service' } })) },
  knowsAbout: ['שיווק דיגיטלי', 'קידום ממומן', 'Google Ads', 'Meta Ads', 'TikTok Ads', 'בניית אתרים', 'WordPress', 'CRM', 'אוטומציה עסקית', 'בוט וואטסאפ', 'סוכני AI', 'SEO', 'GEO', 'ניהול רשתות חברתיות']
};
const PERSON = { '@type': 'Person', '@id': SITE + '/about#barak', name: 'ברק לוי', alternateName: 'Barak Levi', jobTitle: 'מייסד ומנכ״ל Kidum Digital', url: SITE + '/about', worksFor: { '@id': SITE + '/#org' },
  knowsAbout: ['שיווק דיגיטלי', 'קידום ממומן', 'Google Ads', 'Meta Ads', 'CRM', 'אוטומציה עסקית', 'סוכני AI', 'SEO', 'GEO'] };
const WEBSITE = { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'Kidum Digital', alternateName: 'קידום דיגיטל', inLanguage: 'he-IL', publisher: { '@id': SITE + '/#org' } };
const crumbs = list => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) });
const faqLd = (url, qa) => qa.length ? { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: txt(q), acceptedAnswer: { '@type': 'Answer', text: txt(a) } })) } : null;

function ldFor(route, d) {
  const url = SITE + (route === '/' ? '/' : route), [title, desc] = META[route];
  const page = { '@type': 'WebPage', '@id': url + '#webpage', url, name: title, description: desc, inLanguage: 'he-IL', isPartOf: { '@id': SITE + '/#website' }, about: { '@id': SITE + '/#org' }, dateModified: TODAY,
    primaryImageOfPage: { '@type': 'ImageObject', url: ogFor(route) } };
  const g = [ORG, WEBSITE, page, PERSON];
  if (route === '/') { page['@type'] = ['WebPage', 'CollectionPage']; g.push(faqLd(url, d.homeFaq)); }
  else if (route.startsWith('/services/')) {
    const s = d.svc;
    g.push({ '@type': 'Service', '@id': url + '#service', name: s.t, serviceType: s.t, description: txt(s.d), url, provider: { '@id': SITE + '/#org' }, areaServed: { '@type': 'Country', name: 'Israel' }, availableLanguage: 'he',
      hasOfferCatalog: { '@type': 'OfferCatalog', name: s.t, itemListElement: s.subs.map(x => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: txt(x[0]), description: txt(x[1]) } })) } });
    g.push(faqLd(url, d.faq));
    g.push(crumbs([['ראשי', '/'], ['שירותים', '/#services'], [s.t, route]]));
    page.mainEntity = { '@id': url + '#service' };
  } else if (route === '/about') { page['@type'] = 'AboutPage'; page.mainEntity = { '@id': SITE + '/#org' }; g.push(crumbs([['ראשי', '/'], ['מי אנחנו', route]])); }
  else if (!NOINDEX.has(route)) g.push(crumbs([['ראשי', '/'], [title.split(' | ')[0], route]]));
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': g.filter(Boolean) }).replace(/</g, '\\u003c');
}
function ogFor(route) {
  const k = route === '/' ? 'home' : route.startsWith('/services/') ? route.split('/')[2] : route === '/about' ? 'about' : 'home';
  return SITE + (fs.existsSync(path.join(PUB, 'og', k + '.jpg')) ? `/og/${k}.jpg` : '/og.png');
}

/* ---------- compose one page ---------- */
function compose(route, d) {
  let h = TPL;
  const [title, desc, sTitle = title, sDesc = desc] = META[route], url = SITE + (route === '/' ? '/' : route), og = ogFor(route), noindex = NOINDEX.has(route);
  const rep = (re, to) => { if (!re.test(h)) throw new Error('pattern not found: ' + re + ' on ' + route); h = h.replace(re, to); };
  rep(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  rep(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`);
  rep(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(sTitle)}">`);
  rep(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(sDesc)}">`);
  rep(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${og}"><meta property="og:image:secure_url" content="${og}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${esc(sTitle)}">`);
  const head = [
    noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">',
    route === '/404' ? '' : `<link rel="canonical" href="${url}">`,
    route === '/404' ? '' : `<meta property="og:url" content="${url}">`,
    `<meta name="twitter:title" content="${esc(sTitle)}"><meta name="twitter:description" content="${esc(sDesc)}"><meta name="twitter:image" content="${og}"><meta name="twitter:image:alt" content="${esc(sTitle)}">`,
    `<meta itemprop="name" content="${esc(sTitle)}"><meta itemprop="image" content="${og}">`,
    '<link rel="alternate" type="text/plain" title="LLM summary" href="/llms.txt">',
    route === '/404' ? '' : `<link rel="alternate" hreflang="he" href="${url}"><link rel="alternate" hreflang="x-default" href="${url}">`,
    '<meta name="author" content="Kidum Digital">',
    noindex ? '' : `<script type="application/ld+json">${ldFor(route, d)}</script>`,
    `<script>window.PMETA=${JSON.stringify(Object.fromEntries(Object.entries(META).map(([k, v]) => [k, v.slice(0, 2)])))};</script>`
  ].filter(Boolean).join('\n');
  h = h.replace('</title>', '</title>\n' + head);
  for (const [id, html] of Object.entries(d.fill)) {
    const re = new RegExp(`(<(\\w+)\\b[^>]*\\sid="${id}"[^>]*>)(</\\2>)`);
    if (re.test(h)) h = h.replace(re, (m, a, t, b) => a + html + b);
  }
  if (route !== '/') {
    rep(/<body>/, '<body class="page">');
    const a = h.indexOf('<div class="home">'), b = h.indexOf('<div class="sp" id="sp"></div>');
    if (a < 0 || b < 0) throw new Error('home markers missing');
    const end = h.lastIndexOf('</div>', b);
    /* home sections are kept for in-app navigation but parked in an inert <template>, so they are not part of this page's content */
    h = h.slice(0, a) + '<template id="hometpl">' + h.slice(a, end + 6) + '</template><script>(function(t){t&&t.replaceWith(t.content)})(document.getElementById("hometpl"))</script>' + h.slice(end + 6);
    h = h.replace('<div class="sp" id="sp"></div>', `<div class="sp" id="sp">${d.sp}</div>`);
  }
  return h;
}

(async () => {
  const srv = await serve(), base = `http://127.0.0.1:${srv.address().port}`;
  const br = await chromium.launch(), ctx = await br.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  const out = {}, llm = [];
  for (const route of ROUTES) {
    const pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(e.message));
    await pg.goto(base + (route === '/404' ? '/this-page-does-not-exist' : route), { waitUntil: 'load' });
    await pg.waitForTimeout(600);
    const d = await pg.evaluate(({ PREFILL, route }) => {
      const $ = id => document.getElementById(id), fill = {};
      PREFILL.forEach(id => { const e = $(id); if (e) fill[id] = e.innerHTML; });
      const sp = $('sp').innerHTML;
      const qa = el => [...el.querySelectorAll('details')].map(x => [x.querySelector('summary').innerHTML, x.querySelector('.ans').innerHTML]);
      const r = { fill, sp, homeFaq: $('faqList') ? qa($('faqList')) : [], faq: [], text: '' };
      const m = route.match(/^\/services\/([a-z-]+)/);
      if (m) { const BY = window.KD_BY, k = Object.keys(BY).find(k => ({ ads: 'paid-advertising', web: 'website-building', crm: 'crm-automation', ai: 'ai-agents', seo: 'seo', soc: 'social-media' })[k] === m[1]); const s = BY[k]; r.svc = { t: s.t, d: s.d, subs: s.subs }; r.faq = qa($('sp')); }
      r.text = (route === '/' ? document.querySelector('main .home') : $('sp')).innerText;
      return r;
    }, { PREFILL, route });
    if (errs.length) console.warn('  page errors on', route, errs.slice(0, 3));
    if (route !== '/' && !d.sp.trim()) throw new Error('empty page content on ' + route);
    out[route] = d; await pg.close();
    console.log('rendered', route, d.sp.length, 'chars');
    if (!NOINDEX.has(route)) llm.push([route, META[route][0], d.text]);
  }
  await br.close(); srv.close();

  /* the big shared <style> and app <script> go to hashed, long-cached files: every page after the first loads ~3x lighter */
  const crypto = require('crypto'), ASSETS = path.join(PUB, 'assets');
  const pages = ROUTES.map(route => [route, compose(route, out[route])]);
  const pick = (h, re) => { let best = null; for (const m of h.matchAll(re)) if (!best || m[1].length > best[1].length) best = m; return best; };
  const RE_CSS = /<style>([\s\S]*?)<\/style>/g, RE_JS = /<script>([\s\S]*?)<\/script>/g;
  const css0 = pick(pages[0][1], RE_CSS)[1], js0 = pick(pages[0][1], RE_JS)[1];
  for (const [r, h] of pages) if (pick(h, RE_CSS)[1] !== css0 || pick(h, RE_JS)[1] !== js0) throw new Error('shared css/js differs on ' + r);
  const hash = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
  const cssF = `/assets/app.${hash(css0)}.css`, jsF = `/assets/app.${hash(js0)}.js`;
  fs.rmSync(ASSETS, { recursive: true, force: true }); fs.mkdirSync(ASSETS, { recursive: true });
  fs.writeFileSync(path.join(PUB, cssF), css0); fs.writeFileSync(path.join(PUB, jsF), js0);
  for (const [route, h0] of pages) {
    const h = h0.replace('<style>' + css0 + '</style>', () => `<link rel="stylesheet" href="${cssF}">`).replace('<script>' + js0 + '</script>', () => `<script src="${jsF}"></script>`);
    const f = route === '/' ? 'index.html' : route.slice(1) + '.html';
    fs.mkdirSync(path.dirname(path.join(PUB, f)), { recursive: true });
    fs.writeFileSync(path.join(PUB, f), h);
  }
  console.log('shared assets', cssF, (css0.length / 1024 | 0) + 'KB', jsF, (js0.length / 1024 | 0) + 'KB');
  const G = require('./guides.cjs')();
  console.log('built guides', G.guides.length);
  const idx = ROUTES.filter(r => !NOINDEX.has(r));
  const extra = [[G.index.route, TODAY, '0.8'], ...G.guides.map(g => [g.route, g.updated, '0.7'])];
  const pri = r => r === '/' ? '1.0' : r.startsWith('/services/') ? '0.9' : r === '/about' ? '0.7' : '0.3';
  fs.writeFileSync(path.join(PUB, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    [...idx.map(r => [r, TODAY, pri(r)]), ...extra].map(([r, d, p]) => `  <url><loc>${SITE}${r === '/' ? '/' : r}</loc><lastmod>${d}</lastmod><priority>${p}</priority></url>`).join('\n') + '\n</urlset>\n');
  fs.writeFileSync(path.join(ROOT, 'api', '_urls.js'), '// generated by scripts/build.cjs\nexport default ' + JSON.stringify([...idx, ...extra.map(x => x[0])].map(r => SITE + (r === '/' ? '/' : r)), null, 1) + ';\n');
  const llmsBase = fs.readFileSync(path.join(SRC, 'llms.md'), 'utf8').trim();
  const faqAll = [['כללי', out['/'].homeFaq], ...Object.values(SL).map(sl => [META['/services/' + sl][0].split(' | ')[0], out['/services/' + sl].faq])];
  const guidesMd = `\n\n## מדריכים\n- [כל המדריכים](${G.index.url})\n` + G.guides.map(g => `- [${g.title}](${g.url}): ${g.desc}`).join('\n');
  fs.writeFileSync(path.join(PUB, 'llms.txt'), llmsBase + guidesMd + '\n\n## שאלות נפוצות\n' + faqAll.map(([h, qa]) => qa.length ? `\n### ${h}\n` + qa.map(([q, a2]) => `- **${txt(q)}** ${txt(a2)}`).join('\n') : '').join('\n') + `\n\n_עודכן: ${TODAY}_\n`);
  fs.writeFileSync(path.join(PUB, 'llms-full.txt'), `# Kidum Digital (קידום דיגיטל) - תוכן האתר המלא\n\n> ${META['/'][1]}\n\nאתר: ${SITE}/ · טלפון: 077-2313548 · וואטסאפ: 050-909-2293 · שעות: א׳–ה׳ 08:00–20:00\n\n` +
    llm.filter(([r]) => !LEGAL.includes(r.slice(1))).map(([r, t, x]) => `---\n\n## ${t.split(' | ')[0]}\nURL: ${SITE}${r === '/' ? '/' : r}\n\n${x.replace(/\n{3,}/g, '\n\n').trim()}\n`).join('\n') +
    G.guides.map(g => `---\n\n## מדריך: ${g.title}\nURL: ${g.url}\nעודכן: ${g.updated}\n\n${g.text.replace(/\n{3,}/g, '\n\n').trim()}\n`).join('\n'));
  console.log('syntax ok · built', ROUTES.length, 'pages');
})().catch(e => { console.error(e); process.exit(1); });
