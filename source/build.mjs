/* Builds the uploadable site: one homepage and one booking page per language.
   Usage: npm install, then: node build.mjs ../site */
import { build, transform } from 'esbuild';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { SITE, CONTACT, MAP_URL, GEO, LANGS, TOUR_LANGS, GALLERY, NATIONALITIES, OTHER, CODES } from './content.js';

const OUT = resolve(process.argv[2] || '../site');
const hash = t => createHash('sha256').update(t).digest('hex').slice(0, 8);
const put = (f, t) => writeFileSync(`${OUT}/${f}`, t);
const js = { bundle: true, jsx: 'transform', define: { 'process.env.NODE_ENV': '"production"' } };

/* ---------- 1. Words. Every language must have exactly the same keys as English. ---------- */
const read = code => Object.fromEntries(readFileSync(`i18n/${code}.txt`, 'utf8').split(/\r?\n/).filter(Boolean).map(l => {
  const i = l.indexOf(' = ');
  if (i < 0) throw new Error(`${code}: no " = " in: ${l}`);
  return [l.slice(0, i), l.slice(i + 3).trim()];
}));
const en = read('en'), keys = Object.keys(en);
const UNDER18 = { en: 'Under 18', ar: 'أقل من 18', hi: '18 से कम', ur: '18 سے کم', tl: 'Wala pang 18' };
const folder = c => (c === 'en' ? '' : `${c}/`);

function words(code) {
  const w = { brand1: en.brand1, brand2: en.brand2, ...read(code) };
  const bad = keys.filter(k => !w[k]).concat(Object.keys(w).filter(k => !(k in en)));
  for (const k of keys) for (const m of en[k].match(/\{\w+\}/g) || []) if (!w[k]?.includes(m)) bad.push(`${k} ${m}`);
  if (bad.length) throw new Error(`${code}: check ${bad.join(', ')}`);

  const base = code === 'en' ? '' : '../';
  const langName = new Intl.DisplayNames(code, { type: 'language' }), region = new Intl.DisplayNames(code, { type: 'region' });
  const tourLangs = TOUR_LANGS.map(([v, c]) => [v, langName.of(c)]);
  w.v5p = w.v5p.replace('{list}', new Intl.ListFormat(code, { type: 'conjunction' }).format(tourLangs.map(l => l[1])));
  const me = LANGS.find(l => l.code === code);
  const shared = { code, dir: me.dir, name: me.name, short: me.short, base,
    langs: LANGS.map(l => ({ ...l, home: base + folder(l.code) || './', register: `${base}${folder(l.code)}Register.html` })) };
  const pick = ks => Object.fromEntries(ks.map(k => [k, w[k]]));
  return { w,
    home: { ...shared, ...pick(keys.slice(4)) },
    register: { ...shared, ...pick(['brand1', 'brand2', 'language', 'skip']), under18: UNDER18[code], tourLangs,
      nationalities: NATIONALITIES.map(([v, r, ar]) => [v, code === 'en' ? v : code === 'ar' ? ar : r ? region.of(r) : OTHER[code]]),
      codes: CODES.map(([c, ...r]) => [c, r.map(x => region.of(x)).join(' / ')]) } };
}

/* ---------- 2. Render to real HTML, so pages work before scripts load and search engines can read them. ---------- */
async function renderer(name) {
  const f = resolve(`.tmp-${name}.cjs`);
  await build({ ...js, platform: 'node', format: 'cjs', outfile: f, stdin: { resolveDir: '.', loader: 'jsx',
    contents: `import React from 'react';import {renderToString} from 'react-dom/server';import P from './${name}.jsx';export const render=t=>renderToString(<P t={t}/>);` } });
  const m = await import(pathToFileURL(f).href);
  rmSync(f);
  return m.render || m.default.render;
}
async function client(name) {
  const r = await build({ ...js, minify: true, write: false, target: 'es2019', legalComments: 'none', stdin: { resolveDir: '.', loader: 'jsx',
    contents: `import React from 'react';import {hydrateRoot} from 'react-dom/client';import P from './${name}.jsx';hydrateRoot(document.getElementById('root'),<P t={JSON.parse(document.getElementById('t').textContent)}/>);` } });
  const t = r.outputFiles[0].text;
  put(`${name}.js`, t);
  return `${name}.js?v=${hash(t)}`;
}
async function css(name) {
  const { code } = await transform(readFileSync(`${name}.css`, 'utf8'), { loader: 'css', minify: true });
  put(`${name}.css`, code);
  return `${name}.css?v=${hash(code)}`;
}

/* ---------- 3. Structured data (schema.org). Only facts that are on the page. ---------- */
const id = x => `${SITE}/#${x}`;
const img = f => `${SITE}/assets/${f}`;
const org = { '@type': 'Organization', '@id': id('organization'), name: 'Kuwait Mosques Tour Center', url: `${SITE}/`, logo: `${SITE}/icon-512.png`,
  ...(CONTACT.email && { email: CONTACT.email }), ...(CONTACT.phone && { telephone: CONTACT.phone }) };
const site = { '@type': 'WebSite', '@id': id('website'), url: `${SITE}/`, name: 'Kuwait Mosques Tour Center', inLanguage: LANGS.map(l => l.code), publisher: { '@id': id('organization') } };
const mosque = w => ({ '@type': ['Mosque', 'TouristAttraction'], '@id': id('mosque'), name: 'Masjid Badriya',
  alternateName: ['Badriya Nasser Al-Jeyan Mosque', 'Golden Mosque', 'مسجد بدرية ناصر الجيعان', 'الجامع الذهبي'],
  description: w.m_p1, url: `${SITE}/`, image: [img('hero-2400.webp'), img('gallery/mosque-night.webp'), img('gallery/four-minarets.webp')],
  address: { '@type': 'PostalAddress', addressLocality: 'Salmiya', addressRegion: 'Hawalli Governorate', addressCountry: 'KW' },
  geo: { '@type': 'GeoCoordinates', latitude: GEO.lat, longitude: GEO.lng }, hasMap: MAP_URL, isAccessibleForFree: true });
const tour = (w, home, book) => ({ '@type': 'TouristTrip', '@id': `${home}#tour`, name: w.eyebrow, url: home, description: w.intro, provider: { '@id': id('organization') },
  offers: { '@type': 'Offer', price: 0, priceCurrency: 'KWD', url: book },
  itinerary: { '@type': 'ItemList', numberOfItems: 6, itemListElement: [1, 2, 3, 4, 5, 6].map(i => ({ '@type': 'ListItem', position: i, name: w[`s${i}`], description: w[`s${i}p`] })) } });
const faq = (w, home) => ({ '@type': 'FAQPage', '@id': `${home}#faq`, mainEntity: [1, 2, 3, 4, 5, 6].map(i => ({ '@type': 'Question', name: w[`q${i}`], acceptedAnswer: { '@type': 'Answer', text: w[`a_${i}`] } })) });
const page = (url, title, description, code) => ({ '@type': 'WebPage', '@id': `${url}#page`, url, name: title, description, inLanguage: code, isPartOf: { '@id': id('website') }, about: { '@id': id('mosque') } });

const safe = o => JSON.stringify(o).replace(/</g, '\\u003c');
const esc = t => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const alternates = file => [...LANGS.map(l => [l.code, l.code]), ['x-default', 'en']].map(([h, c]) => [h, `${SITE}/${folder(c)}${file}`]);
const RTL = ['ar', 'ur'], LATIN = ['en', 'tl'];

function html({ code = 'en', base = '', file, title, desc, body, data, script, styles, graph, head = '', robots }) {
  const url = file == null ? '' : `${SITE}/${folder(code)}${file}`;
  const fonts = RTL.includes(code) ? ['arabic-400', 'arabic-600'] : LATIN.includes(code) ? ['cormorant', 'manrope'] : [];
  return `<!doctype html>
<html lang="${code}" dir="${RTL.includes(code) ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${robots || 'index, follow, max-image-preview:large, max-snippet:-1'}">
${url && `<link rel="canonical" href="${url}">
${alternates(file).map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${u}">`).join('\n')}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kuwait Mosques Tour Center">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`}
<meta name="theme-color" content="#2A1F14">
<link rel="icon" href="${base}favicon.ico" sizes="48x48">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}apple-touch-icon.png">
<link rel="manifest" href="${base}site.webmanifest">
${head}
${fonts.map(f => `<link rel="preload" href="${base}fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n')}
${styles.map(s => `<link rel="stylesheet" href="${base}${s}">`).join('\n')}
${graph ? `<script type="application/ld+json">${safe({ '@context': 'https://schema.org', '@graph': graph })}</script>` : ''}
</head>
<body>
<div id="root">${body}</div>
${data ? `<script type="application/json" id="t">${safe(data)}</script>\n<script src="${base}${script}" defer></script>` : ''}
</body>
</html>
`;
}

/* ---------- 4. Pages ---------- */
mkdirSync(OUT, { recursive: true });
const main = await css('styles'), reg = await css('register');
const homeJs = await client('home'), regJs = await client('register');
const renderHome = await renderer('home'), renderReg = await renderer('register');
for (const { code } of LANGS) {
  const { w, home, register } = words(code), base = home.base;
  const H = `${SITE}/${folder(code)}`, R = `${H}Register.html`;
  mkdirSync(`${OUT}/${folder(code)}`, { recursive: true });
  put(`${folder(code)}index.html`, html({ code, base, file: '', title: w.title, desc: w.desc, body: renderHome(home), data: home, script: homeJs, styles: [main],
    graph: [site, org, page(H, w.title, w.desc, code), mosque(w), tour(w, H, R), faq(w, H)],
    head: `<link rel="preload" as="image" media="(max-width: 768px)" imagesrcset="${base}assets/hero-phone-800.webp 800w, ${base}assets/hero-phone-1400.webp 1400w" imagesizes="100vw" fetchpriority="high">
<link rel="preload" as="image" media="(min-width: 769px)" imagesrcset="${base}assets/hero-1400.webp 1400w, ${base}assets/hero-2400.webp 2400w" imagesizes="100vw" fetchpriority="high">
<noscript><style>.gallery-grid .gallery-item{display:block!important}.gallery-more{display:none!important}</style></noscript>` }));
  const title = w.btitle;
  put(`${folder(code)}Register.html`, html({ code, base, file: 'Register.html', title, desc: w.bdesc, body: renderReg(register), data: register, script: regJs, styles: [main, reg],
    graph: [site, org, page(R, title, w.bdesc, code), mosque(w), { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: w.brand1, item: H }, { '@type': 'ListItem', position: 2, name: w.book, item: R }] }] }));
}
put('404.html', html({ title: 'Page not found | Kuwait Mosques Tour Center', desc: 'This page does not exist.', robots: 'noindex', styles: [main], base: '/',
  body: `<main class="s-faq" style="min-height:100vh;display:grid;place-items:center;text-align:center;padding:40px 20px"><div><h1 style="font:500 40px/1.15 var(--font-serif)">This page has moved or does not exist.</h1><p style="margin:16px 0 28px">You can go back to the homepage or book your free tour.</p><a class="btn btn-primary" href="/">Go to the homepage</a></div></main>` }));

/* ---------- 5. Files for search engines and AI tools ---------- */
const today = new Date().toISOString().slice(0, 10);
put('robots.txt', `User-agent: *\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`);
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${['', 'Register.html'].flatMap(f => LANGS.map(l => `<url><loc>${SITE}/${folder(l.code)}${f}</loc><lastmod>${today}</lastmod>${alternates(f).map(([h, u]) => `<xhtml:link rel="alternate" hreflang="${h}" href="${u}"/>`).join('')}${f ? '' : GALLERY.map(g => `<image:image><image:loc>${img(`gallery/${g.id}.webp`)}</image:loc></image:image>`).join('')}</url>`)).join('\n')}
</urlset>
`);
const e = words('en').w;
put('llms.txt', `# Kuwait Mosques Tour Center

> Free 75-minute guided tours of Masjid Badriya (Badriya Nasser Al-Jeyan Mosque, also called the Golden Mosque) in Salmiya, Kuwait. Open to every faith and background.

${e.e_p}

- Price: free, including coffee, books and a small gift
- Time: ${e.v1p} ${e.v2p}
- Tour languages on request: ${TOUR_LANGS.map(l => l[0]).join(', ')}
- Dress: ${e.v3p}
- Location: Salmiya, Hawalli Governorate, Kuwait (${GEO.lat}, ${GEO.lng}). ${e.m_p1}

## Pages

- [Home](${SITE}/): the tour, photos, the mosque, visitor information and questions
- [Book a tour](${SITE}/Register.html): choose a date, time and language

## The website in other languages

${LANGS.filter(l => l.code !== 'en').map(l => `- [${l.name}](${SITE}/${l.code}/)`).join('\n')}

## Questions

${[1, 2, 3, 4, 5, 6].map(i => `### ${e[`q${i}`]}\n${e[`a_${i}`]}`).join('\n\n')}
`);
put('site.webmanifest', JSON.stringify({ name: 'Kuwait Mosques Tour Center', short_name: 'Mosque Tour', start_url: '/', display: 'browser', background_color: '#FAF6EE', theme_color: '#2A1F14', icons: [{ src: '/icon-512.png', sizes: '512x512', type: 'image/png' }] }));
console.log(`built ${LANGS.length} languages to`, OUT);
