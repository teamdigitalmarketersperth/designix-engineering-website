/**
 * Static site generator for designix.com.au. Plain Node, no dependencies.
 * Writes HTML pages, sitemap.xml and robots.txt into ../public. CSS, JS, fonts and images in public/ are hand-authored.
 * Usage: node tools/build.mjs            (production: index, follow)
 *        node tools/build.mjs --noindex  (staging / preview)
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, audiences, services, packages, specialist, process, deliverables, why, faqs, sendUs, serviceOptions } from './content.mjs';
import { glyph, glyphDefs } from './glyphs.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, '..', 'public');
const NOINDEX = process_argv().includes('--noindex');
/* --base=/repo-name/ when hosted in a subfolder (GitHub Pages): only 404.html needs it, every other page is relative. */
const BASE = (process_argv().find((a) => a.startsWith('--base=')) ?? '--base=/').slice(7).replace(/\/?$/, '/');
const logoPaths = JSON.parse(readFileSync(join(here, 'logo-paths.json'), 'utf8'));
const sheetRaw = readFileSync(join(here, 'sheet.svg'), 'utf8');
const YEAR = new Date().getFullYear();
const ASSET_V = Date.now().toString(36);

function process_argv() { return globalThis.process.argv.slice(2); }
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const words = (s) => s.split(/\s+/).filter(Boolean).length;

/* ------------------------------------------------------------------ icons + logo */
const ICONS = {
  phone: '<path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11 11 0 0 0 7.2 7.2l1.4-2.1 4.2 1.6V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5Z"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  whatsapp: '<path d="M4.2 19.8 5.3 16A8.5 8.5 0 1 1 8.4 19l-4.2.8Z"/><path d="M9.2 8.6c.2 2.9 2.6 5.5 5.6 5.9l1-1.4-1.9-.9-.7.7a4.6 4.6 0 0 1-2.4-2.4l.7-.7-.9-1.9-1.4.7Z"/>',
  arrow: '<path d="M4 12h15m-5.5-6 6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  upload: '<path d="M12 15V4m-4.5 4.5L12 4l4.5 4.5M4 15v3.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V15"/>',
  pin: '<path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
};
const icon = (n, size = 20) => `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[n]}</svg>`;

function logo(tone = 'light', label = 'Designix Engineering, home') {
  const bar = tone === 'light' ? '#122B45' : '#F4F6F8';
  const sub = tone === 'light' ? '#4A5D70' : '#A9B4BF';
  return `<svg class="logo" viewBox="${logoPaths.viewBox}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><path fill="${bar}" d="${logoPaths.mark}"/><path fill="#E8742B" d="${logoPaths.dPath}"/><path fill="${bar}" d="${logoPaths.designix}"/><path fill="${sub}" d="${logoPaths.eng}"/></svg>`;
}

/* Capsule button: label pill + detached disc. */
const cap = (href, label, { size = '', ghost = false, ico = 'arrow', attrs = '' } = {}) =>
  `<a class="cap${size ? ' cap-' + size : ''}${ghost ? ' cap-ghost' : ''}" href="${href}"${attrs}><span class="cap-label">${esc(label)}</span><span class="cap-disc" aria-hidden="true">${icon(ico, size === 'lg' ? 22 : 18)}</span></a>`;

/* ------------------------------------------------------------------ navigation */
const NAV = [
  { href: '/about/', label: 'About' },
  { href: '/services/', label: 'Services' },
  { href: '/what-we-offer/', label: 'What We Offer' },
  { href: '/projects/', label: 'Projects' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/contact/', label: 'Contact' },
];
const isCurrent = (path, href) => (href === '/' ? path === '/' : path.startsWith(href));

function header(path) {
  const links = NAV.map((n) => `<li><a href="${n.href}"${isCurrent(path, n.href) ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('');
  return `
<a class="skip" href="#main">Skip to content</a>
<header class="hdr" data-header>
  <div class="wrap hdr-in">
    <a class="hdr-logo" href="/">${logo('light')}</a>
    <nav class="hdr-nav" aria-label="Primary"><ul>${links}</ul></nav>
    <a class="hdr-phone" href="${site.phoneHref}">${icon('phone', 16)}<span>${site.phone}</span></a>
    ${cap('/contact/', 'Get a quote', { size: 'sm', attrs: ' data-cta="header"' }).replace('class="cap', 'class="hdr-cta cap')}
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-menu" aria-label="Open menu" data-menu-toggle>
      <span class="menu-btn-t" aria-hidden="true">Menu</span><span class="menu-btn-disc" aria-hidden="true"><i></i><i></i></span>
    </button>
  </div>
  <div class="menu" id="site-menu" data-menu-panel>
    <div class="wrap menu-in">
      <nav aria-label="Mobile"><ul class="menu-list"><li><a href="/"${path === '/' ? ' aria-current="page"' : ''}>Home</a></li>${links}</ul></nav>
      <div class="menu-contact">
        <a class="menu-phone" href="${site.phoneHref}">${site.phone}</a>
        <a href="${site.whatsapp}" rel="noopener">WhatsApp</a>
        <a href="mailto:${site.email}">${site.email}</a>
        ${cap('/contact/', site.cta)}
      </div>
    </div>
  </div>
</header>`;
}

function footer() {
  return `
<footer class="ftr">
  <div class="wrap">
    <div class="ftr-top">
      <div class="ftr-brand">
        <a class="ftr-logo" href="/">${logo('dark')}</a>
        <p>Mechanical drafting, detailing and project support. ${site.location}.</p>
      </div>
      <nav class="ftr-col" aria-label="Services"><h2 class="ftr-h">Services</h2><ul>${services.map((s) => `<li><a href="/services/${s.slug}/">${esc(s.title)}</a></li>`).join('')}</ul></nav>
      <nav class="ftr-col" aria-label="Company"><h2 class="ftr-h">Company</h2><ul>${NAV.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}</ul></nav>
      <div class="ftr-col ftr-contact"><h2 class="ftr-h">Contact</h2>
        <a class="ftr-phone" href="${site.phoneHref}">${site.phone}</a>
        <a href="mailto:${site.email}">${site.email}</a>
        <a href="${site.whatsapp}" rel="noopener">WhatsApp</a>
        <p>${site.location}</p>
      </div>
    </div>
    <div class="ftr-base">
      <p>© ${YEAR} ${site.legalName}</p>
      <p class="ftr-scope">Drafting and detailing, not engineering certification.</p>
      <ul><li><a href="/privacy/">Privacy</a></li><li><a href="/terms/">Terms</a></li></ul>
    </div>
  </div>
</footer>
<nav class="mbar" aria-label="Quick contact">
  <a href="${site.phoneHref}">${icon('phone', 18)}Call</a>
  <a href="${site.whatsapp}" rel="noopener">${icon('whatsapp', 18)}WhatsApp</a>
  <a class="mbar-cta" href="/contact/">Get a quote${icon('arrow', 18)}</a>
</nav>`;
}

/* ------------------------------------------------------------------ structured data */
const orgLd = {
  '@type': 'ProfessionalService',
  '@id': `${site.origin}/#business`,
  name: site.legalName,
  alternateName: site.name,
  url: `${site.origin}/`,
  logo: `${site.origin}/img/designix-logo-provisional-light.svg`,
  telephone: site.phoneIntl,
  email: site.email,
  address: { '@type': 'PostalAddress', addressLocality: site.locality, addressRegion: site.region, addressCountry: 'AU' },
  areaServed: { '@type': 'Country', name: 'Australia' },
  description: 'Mechanical design, CAD drafting, detailing and fabrication project coordination for Australian manufacturers, fabricators, OEMs and engineering teams.',
  knowsAbout: services.map((s) => s.title),
};
const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${site.origin}${url}` })),
});
const faqLd = (list) => ({
  '@type': 'FAQPage',
  mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

/* ------------------------------------------------------------------ layout */
function page({ path, title, description, body, ld = [], bodyClass = '', preload = '', modules = [] }) {
  const usesGsap = body.includes('data-stage');
  const graph = { '@context': 'https://schema.org', '@graph': [orgLd, ...ld] };
  const canonical = `${site.origin}${path}`;
  return `<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${NOINDEX ? 'noindex, nofollow' : 'index, follow'}">
<meta name="theme-color" content="#FFFFFF">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="en_AU">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.origin}/img/c-part-solid.webp">
<link rel="icon" href="/img/designix-mark-provisional.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/hanken-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
${preload}<link rel="stylesheet" href="/css/site.css?v=${ASSET_V}">
<script>document.documentElement.classList.add('js')</script>
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>
<body class="${bodyClass}">
${glyphDefs}
${header(path)}
<main id="main">
${body}
</main>
${footer()}
${usesGsap ? '<script src="/js/vendor/gsap.min.js" defer></script>\n' : ''}<script src="/js/config.js?v=${ASSET_V}" defer></script>
<script src="/js/main.js?v=${ASSET_V}" defer></script>
${modules.map((m) => `<script type="module" src="${m}?v=${ASSET_V}"></script>`).join('\n')}
</body>
</html>
`;
}

/* ------------------------------------------------------------------ shared blocks */
function faqList(list, { headingLevel = 3 } = {}) {
  const h = `h${headingLevel}`;
  return `<div class="faq-list">${list.map((f) => `
    <details class="fq" id="${f.id}" data-faq>
      <summary><${h} class="fq-q">${esc(f.q)}</${h}><span class="fq-ic" aria-hidden="true">${icon('plus', 18)}</span></summary>
      <div class="fq-a"><p>${esc(f.a)}</p></div>
    </details>`).join('')}</div>`;
}

function quoteForm(id = 'q') {
  const f = (s) => `${id}-${s}`;
  const field = (name, label, { type = 'text', req = true, ac = '', extra = '' } = {}) => `
      <div class="field" data-field><label for="${f(name)}">${label}${req ? ' <span class="req" aria-hidden="true">*</span>' : ' <span class="opt">(optional)</span>'}</label><input id="${f(name)}" name="${name}" type="${type}"${ac ? ` autocomplete="${ac}"` : ''}${req ? ` required data-validate aria-describedby="${f(name)}-e"` : ''}${extra}><p class="f-err" id="${f(name)}-e" data-error></p></div>`;
  return `
  <form class="qform" data-quote-form action="#" method="post" enctype="multipart/form-data" novalidate>
    <div class="q-row">${field('name', 'Name', { ac: 'name' })}${field('company', 'Company', { req: false, ac: 'organization' })}</div>
    <div class="q-row">${field('email', 'Email', { type: 'email', ac: 'email' })}${field('phone', 'Phone', { type: 'tel', ac: 'tel' })}</div>
    <div class="q-row">
      <div class="field" data-field><label for="${f('service')}">Service <span class="req" aria-hidden="true">*</span></label>
        <div class="select"><select id="${f('service')}" name="service" required data-validate aria-describedby="${f('service')}-e"><option value="">Choose a service</option>${serviceOptions.map((o) => `<option>${esc(o)}</option>`).join('')}</select></div>
        <p class="f-err" id="${f('service')}-e" data-error></p></div>
      ${field('date', 'Required by', { type: 'date', req: false })}
    </div>
    <div class="field" data-field><label for="${f('desc')}">Your brief <span class="req" aria-hidden="true">*</span></label><textarea id="${f('desc')}" name="description" rows="4" required data-validate aria-describedby="${f('desc')}-h ${f('desc')}-e"></textarea><p class="f-help" id="${f('desc')}-h">What are we drawing, what do you have, and what do you need back?</p><p class="f-err" id="${f('desc')}-e" data-error></p></div>
    <div class="field" data-field>
      <span class="flabel" id="${f('files')}-l">Drawings and files <span class="opt">(optional)</span></span>
      <label class="drop" data-drop for="${f('files')}">
        ${icon('upload', 22)}
        <span><strong>Attach files</strong> or drag them here</span>
        <span class="drop-meta">${site.acceptedFiles}. Up to 25 MB each.</span>
        <input id="${f('files')}" type="file" name="files" multiple class="vh" aria-labelledby="${f('files')}-l" accept=".pdf,.dwg,.dxf,.step,.stp,.iges,.igs,.sat,.jpg,.jpeg,.png,.zip">
      </label>
      <ul class="file-list" data-file-list hidden></ul>
    </div>
    <div class="hp" aria-hidden="true"><label for="${f('web')}">Leave this empty</label><input id="${f('web')}" name="website" tabindex="-1" autocomplete="off"></div>
    <div class="field field-check" data-field>
      <input id="${f('consent')}" name="consent" type="checkbox" required data-validate aria-describedby="${f('consent')}-e">
      <label for="${f('consent')}">I agree to Designix using these details to prepare my quote and contact me about it. See our <a href="/privacy/">privacy policy</a>.</label>
      <p class="f-err" id="${f('consent')}-e" data-error></p>
    </div>
    <div class="q-submit">
      <button class="cap cap-lg" type="submit"><span class="cap-label">${site.cta}</span><span class="cap-disc" aria-hidden="true">${icon('arrow', 22)}</span></button>
      <p class="form-status" data-form-status role="status" aria-live="polite"></p>
    </div>
  </form>
  <div class="q-success" data-form-success hidden tabindex="-1">
    <span class="q-mark" aria-hidden="true">${icon('check', 22)}</span>
    <h2 class="q-success-h" data-success-name>Brief received.</h2>
    <p data-success-body>Your fixed-price quote will follow within one business day.</p>
    <p class="q-files" data-success-files></p>
    <button class="cap cap-ghost" type="button" data-form-reset><span class="cap-label">Send another brief</span><span class="cap-disc" aria-hidden="true">${icon('arrow', 18)}</span></button>
  </div>`;
}

function enquiry({ id = 'enquiry', h = 'Let’s Get to Work.', lede = 'Have a sketch, drawing or project in mind? Send us your brief.', level = 2, formId = 'q' } = {}) {
  return `
<section class="enq" id="${id}" aria-labelledby="${id}-h">
  <div class="wrap enq-grid">
    <div class="enq-side">
      <h${level} id="${id}-h" class="enq-h">${h}</h${level}>
      <p class="enq-lede">${lede}</p>
      <a class="enq-phone" href="${site.phoneHref}">${site.phone}</a>
      <ul class="enq-alt">
        <li><a href="${site.whatsapp}" rel="noopener">${icon('whatsapp', 18)}WhatsApp</a></li>
        <li><a href="mailto:${site.email}">${icon('mail', 18)}${site.email}</a></li>
        <li>${icon('pin', 18)}${site.location}</li>
      </ul>
      <p class="enq-note"><strong>${site.offer}.</strong> ${site.quoteNote} ${site.confidentiality}</p>
    </div>
    <div class="enq-card">${quoteForm(formId)}</div>
  </div>
</section>`;
}

/* Drawing sheet with Rev A / Rev B lettering and draw-on hooks. */
function sheet(uid = 'ds') {
  return sheetRaw
    .replace(/id="ds-/g, `id="${uid}-`).replace(/#ds-/g, `#${uid}-`).replace(/aria-labelledby="ds-t ds-d"/, `aria-labelledby="${uid}-t ${uid}-d"`)
    .replace(/<text class="tb-big rev-letter" x="888" y="643">B<\/text>/, '<text class="tb-big rev-letter rl-a" x="888" y="643">A</text><text class="tb-big rev-letter rl-b" x="888" y="643">B</text>')
    .replace(/class="ln ln-visible draw"/g, 'class="ln ln-visible draw" pathLength="1"')
    .replace(/class="(mk[^"]*draw-mk)"/g, 'class="$1" pathLength="1"');
}

/* ------------------------------------------------------------------ photos + cards */
const PHOTO_RATIO = { 'industrial-steel-stairs-walkways': [800, 1200], 'sheet-metal-laser-cutting': [800, 1200], 'steel-staircase-handrails': [800, 1200], 'metal-components-on-blueprints': [800, 450] };
function photo(name, alt, { sizes = '(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw', cls = '', eager = false } = {}) {
  const [w, h] = PHOTO_RATIO[name] ?? [800, 533];
  return `<img class="${cls}" src="/img/photos/${name}-800.webp" srcset="/img/photos/${name}-800.webp 800w, /img/photos/${name}-1600.webp 1600w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

/* Image-topped card: image first, then a title and one short line. */
function serviceCard(s, { level = 3 } = {}) {
  return `
      <li class="card">
        <a class="card-link" href="/services/${s.slug}/">
          <span class="card-media">${photo(s.photo, s.photoAlt)}</span>
          <span class="card-body">
            <h${level} class="card-t">${esc(s.title)}</h${level}>
            <span class="card-d">${esc(s.short)}</span>
            <span class="card-more">Learn more${icon('arrow', 16)}</span>
          </span>
        </a>
      </li>`;
}
const serviceCards = (list = services, opts) => `<ul class="cards">${list.map((s) => serviceCard(s, opts)).join('')}</ul>`;

/* ------------------------------------------------------------------ HOME */
function home() {
  const body = `
<section class="hero" aria-labelledby="hero-h">
  <div class="hero-bg" aria-hidden="true">${photo('engineering-industrial-machinery-hall', '', { sizes: '100vw', cls: 'hero-img', eager: true })}</div>
  <div class="wrap hero-in">
    <div class="hero-main">
      <div class="hero-copy">
        <h1 id="hero-h" class="hero-h"><span class="hl">Precision Drawings.</span> <span class="hl">Reliable Project Support.</span> <span class="hl hl-last">Quick Turnaround.</span></h1>
        <p class="hero-lede">Manufacturing-ready CAD drawings, mechanical detailing and project support for Australian manufacturers, fabricators and engineering teams.</p>
        <div class="hero-actions">
          ${cap('#enquiry', site.cta, { size: 'lg', attrs: ' data-cta="hero"' })}
          <a class="btn-ghost" href="${site.phoneHref}">${icon('phone', 18)}Call ${site.phone}</a>
        </div>
      </div>
      <figure class="hero-part" data-part>
        <div class="graticule" aria-hidden="true"></div>
        <img class="part-img" src="/img/c-part-solid-720.webp" srcset="/img/c-part-solid-540.webp 540w, /img/c-part-solid-720.webp 720w" sizes="(max-width: 1279px) 40vw, 560px" width="720" height="540" alt="3D model of a machined pillow-block bracket">
        <canvas class="part-canvas" data-part-canvas aria-hidden="true"></canvas>
        <figcaption>
          <span class="part-state" data-part-state>Rev B, released</span>
          <span class="fig-note">${site.illustrative}</span>
        </figcaption>
        <div class="part-ctrl" data-part-ctrl hidden>
          <label for="part-range">Edges to solid</label>
          <input id="part-range" type="range" min="0" max="100" value="100" data-part-range>
        </div>
      </figure>
    </div>
    <ul class="hero-cards">
      <li><span class="hc-k">Free</span><span class="hc-v">1st consultation</span></li>
      <li><span class="hc-k">Fixed price</span><span class="hc-v">No hourly creep</span></li>
      <li><span class="hc-k">1 business day</span><span class="hc-v">Quote turnaround</span></li>
    </ul>
  </div>
</section>

<section class="about" aria-labelledby="about-h">
  <div class="wrap about-grid">
    <figure class="about-media">${photo('engineers-reviewing-designs', 'Engineers reviewing a design together on screen', { sizes: '(max-width: 1023px) 100vw, 45vw' })}</figure>
    <div class="about-copy">
      <h2 id="about-h" class="sec-h">Designed for the Workshop.</h2>
      <p class="about-p">A mechanical design, CAD drafting and detailing studio in ${site.location}. We turn sketches, measurements and specifications into accurate 3D models and shop drawings, backed by over seven years of hands-on engineering experience.</p>
      <ul class="chips">${audiences.map((a) => `<li>${icon('check', 16)}${a}</li>`).join('')}</ul>
      <a class="tlink" href="/about/">About Designix${icon('arrow', 18)}</a>
    </div>
  </div>
</section>

<section class="svc" aria-labelledby="svc-h">
  <div class="wrap">
    <div class="sec-head">
      <h2 id="svc-h" class="sec-h">Precision Across Every Detail.</h2>
      <a class="btn-outline" href="/services/">All services${icon('arrow', 16)}</a>
    </div>
    ${serviceCards()}
  </div>
</section>

${processSection()}

<section class="offer" aria-labelledby="offer-h">
  <div class="wrap offer-grid">
    <figure class="offer-media">${photo('steel-staircase-handrails', 'Steel staircase with handrails in an industrial building', { sizes: '(max-width: 1023px) 100vw, 40vw' })}</figure>
    <div class="offer-copy">
      <h2 id="offer-h" class="sec-h">Practical Engineering Support.</h2>
      <p class="sec-p">Three ways to work with Designix.</p>
      <ul class="pk-list">${packages.map((p) => `
        <li class="pk-card"><a href="/what-we-offer/#${p.id}"><span class="pk-t">${esc(p.title)}</span><span class="pk-d">${esc(p.lead)}</span>${icon('arrow', 18)}</a></li>`).join('')}
      </ul>
      <h3 class="spec-h">Specialist capabilities</h3>
      <ul class="chips chips-2">${specialist.map((s) => `<li>${icon('check', 16)}${esc(s.title)}</li>`).join('')}</ul>
      <a class="tlink" href="/what-we-offer/">Everything we offer${icon('arrow', 18)}</a>
    </div>
  </div>
</section>

<section class="why" aria-labelledby="why-h">
  <div class="wrap">
    <h2 id="why-h" class="sec-h why-h">Built on Precision.</h2>
    <ul class="why-cards">${why.map((w) => `
      <li class="wy">
        <p class="wy-v" aria-hidden="true"><span class="wy-num">${esc(w.value)}</span>${w.unit ? `<span class="wy-unit">${esc(w.unit)}</span>` : ''}</p>
        <h3>${esc(w.title)}</h3>
        <p class="wy-b">${esc(w.body)}</p>
      </li>`).join('')}
    </ul>
    <p class="bound-line"><strong>Drafting, not certification.</strong> Where RPEV sign-off is required, we work alongside your registered engineer.</p>
  </div>
</section>

<section class="faq" aria-labelledby="faq-h">
  <div class="wrap faq-grid">
    <div class="faq-head">
      <h2 id="faq-h" class="sec-h">Good to Know.</h2>
      <a class="tlink" href="/faq/">All questions${icon('arrow', 18)}</a>
    </div>
    ${faqList(faqs.filter((f) => f.home))}
  </div>
</section>

${enquiry()}`;

  return page({
    path: '/',
    title: 'Designix Engineering | Mechanical Drafting & Detailing, Pakenham VIC',
    description: 'Manufacturing-ready CAD drawings, mechanical detailing and project support for Australian manufacturers and fabricators. Fixed-price quotes in 1 business day.',
    body,
    bodyClass: 'is-home',
    modules: ['/js/hero-part.js'],
    preload: '<link rel="preload" as="image" href="/img/photos/engineering-industrial-machinery-hall-1600.webp" imagesrcset="/img/photos/engineering-industrial-machinery-hall-800.webp 800w, /img/photos/engineering-industrial-machinery-hall-1600.webp 1600w" imagesizes="100vw" fetchpriority="high">\n',
    ld: [faqLd(faqs.filter((f) => f.home)), { '@type': 'WebSite', '@id': `${site.origin}/#website`, url: `${site.origin}/`, name: site.name, inLanguage: 'en-AU' }],
  });
}

/* Process: one stage, five step cards. Cards drive the stage (and it advances on its own while in view). */
function processSection({ level = 2 } = {}) {
  const h = `h${level}`, h3 = `h${level + 1}`;
  return `
<section class="build" id="process" aria-labelledby="build-h">
  <div class="wrap">
    <div class="sec-head sec-head-dark">
      <${h} id="build-h" class="sec-h">From Brief to Build.</${h}>
      <p>One illustrative job, five stages.</p>
    </div>
    <div class="build-grid">
      <figure class="bstage" data-stage data-state="1">
          <div class="ly ly-sketch" aria-hidden="true">
            <svg class="sketch" viewBox="0 0 520 360">
              <defs><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></defs>
              <rect width="520" height="360" class="sk-paper"/>
              <g filter="url(#rough)" class="sk-ink">
                <path d="M92 292H428V266H92Z"/><path d="M214 266V196H306V266"/><circle cx="260" cy="150" r="74"/><circle cx="260" cy="150" r="40"/>
                <circle cx="120" cy="279" r="7"/><circle cx="400" cy="279" r="7"/>
                <path d="M92 318H428" class="sk-thin"/><path d="M92 312V324M428 312V324" class="sk-thin"/>
                <path d="M352 150H470" class="sk-thin"/><path d="M300 112L340 64H470" class="sk-thin"/>
              </g>
              <text x="236" y="344" class="sk-note">~180</text>
              <text x="360" y="142" class="sk-note">bore for 6210?</text>
              <text x="348" y="58" class="sk-note">grease nipple</text>
            </svg>
          </div>
          <div class="ly ly-quote" aria-hidden="true">
            <div class="qslip">
              <p class="qs-h"><span>Fixed-price quote</span><span class="qs-ref">DX-Q-ILL</span></p>
              <dl>
                <div><dt>Scope</dt><dd>3D model, GA and part drawings, STEP</dd></div>
                <div><dt>Inputs</dt><dd>Sketch, photos, bearing reference</dd></div>
                <div><dt>Turnaround</dt><dd>Stated in your quote</dd></div>
                <div><dt>Price</dt><dd>Fixed</dd></div>
              </dl>
              <p class="qs-stamp">Issued in 1 business day</p>
            </div>
          </div>
          <div class="ly ly-sheet">${sheet('ds')}</div>
          <div class="ly ly-release" aria-hidden="true">
            <ul class="files">${deliverables.map((d, i) => `<li class="file" style="--i:${i}"><span class="file-ext">${d.ext}</span><span class="file-t">${esc(d.title)}</span></li>`).join('')}</ul>
            <p class="rel-stamp">Released for fabrication</p>
          </div>
          <figcaption class="bstage-cap"><span class="bstage-state" data-stage-label>Brief</span><span>${site.illustrative}</span></figcaption>
      </figure>
      <ol class="psteps">${process.map((s, i) => `
        <li><button class="pstep${i === 0 ? ' is-on' : ''}" type="button" data-pstep="${i + 1}" aria-pressed="${i === 0}">
          <span class="ps-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <span class="ps-txt"><${h3} class="ps-t">${esc(s.title)}</${h3}><span class="ps-d">${esc(s.body)}</span></span>
          <span class="ps-bar" aria-hidden="true"></span>
        </button></li>`).join('')}
      </ol>
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------------ inner page hero */
function pageHero({ crumbs: cr = [], h, lede, photoName = '', photoAlt = '' }) {
  const bc = cr.length ? `<nav class="crumbs" aria-label="Breadcrumb"><ol>${cr.map(([n, u], i) => i < cr.length - 1 ? `<li><a href="${u}">${esc(n)}</a></li>` : `<li aria-current="page">${esc(n)}</li>`).join('')}</ol></nav>` : '';
  return `
<section class="phero${photoName ? ' phero-photo' : ''}" aria-labelledby="page-h">
  ${photoName ? `<div class="hero-bg" aria-hidden="true">${photo(photoName, photoAlt, { sizes: '100vw', cls: 'hero-img', eager: true })}</div>` : ''}
  <div class="wrap phero-in">
    ${bc}
    <h1 id="page-h" class="phero-h">${h}</h1>
    ${lede ? `<p class="phero-lede">${lede}</p>` : ''}
  </div>
</section>`;
}

const ctaBand = (h = 'Have a job in mind?', p = `Send your brief. ${site.offer}.`) => `
<section class="ctab" aria-label="Get a quote">
  <div class="wrap">
    <div class="ctab-in">
      <div class="hero-bg" aria-hidden="true">${photo('industrial-steel-stairs-walkways', '', { sizes: '100vw', cls: 'hero-img' })}</div>
      <div class="ctab-copy"><p class="ctab-h">${h}</p><p class="ctab-p">${p}</p></div>
      <div class="ctab-act">${cap('/contact/', site.cta, { size: 'lg' })}<a class="btn-ghost" href="${site.phoneHref}">${icon('phone', 18)}Call ${site.phone}</a></div>
    </div>
  </div>
</section>`;

/* ------------------------------------------------------------------ ABOUT */
function about() {
  const body = `
${pageHero({ crumbs: [['Home', '/'], ['About', '/about/']], h: 'Drawn by someone who has worked the floor.', lede: `A mechanical design, CAD drafting and detailing studio in ${site.location}.`, photoName: 'product-prototype-components' })}
<section class="about" aria-labelledby="ab-1">
  <div class="wrap about-grid">
    <figure class="about-media">${photo('engineers-reviewing-designs', 'Engineers reviewing a design together on screen', { sizes: '(max-width: 1023px) 100vw, 45vw' })}</figure>
    <div class="about-copy">
      <h2 id="ab-1" class="sec-h">Concept to workshop floor.</h2>
      <p class="about-p">Over seven years of hands-on mechanical and project engineering experience goes into practical, buildable documentation, quoted at a fixed price.</p>
      <ul class="chips">${audiences.map((a) => `<li>${icon('check', 16)}${a}</li>`).join('')}</ul>
      <a class="tlink" href="/services/">Our services${icon('arrow', 18)}</a>
    </div>
  </div>
</section>
<section class="why" aria-labelledby="ab-2">
  <div class="wrap">
    <h2 id="ab-2" class="sec-h why-h">At a glance.</h2>
    <ul class="why-cards why-cards-4">
      <li class="wy"><p class="wy-v"><span class="wy-num">7+</span><span class="wy-unit">years</span></p><h3>Hands-on experience</h3><p class="wy-b">Mechanical and project engineering.</p></li>
      <li class="wy"><p class="wy-v"><span class="wy-num">Fixed</span></p><h3>Pricing</h3><p class="wy-b">Quoted within one business day.</p></li>
      <li class="wy"><p class="wy-v"><span class="wy-num">AS 1100</span></p><h3>Drawing standard</h3><p class="wy-b">Or your company standards.</p></li>
      <li class="wy"><p class="wy-v"><span class="wy-num">VIC</span></p><h3>Based in Pakenham</h3><p class="wy-b">Supporting Australian teams.</p></li>
    </ul>
  </div>
</section>
<section class="scope-sec" aria-labelledby="ab-3">
  <div class="wrap scope-grid">
    <h2 id="ab-3" class="sec-h">Drafting, not certification.</h2>
    <div class="bound-diag">
      <div class="bd-box bd-ours"><span>Designix</span><b>CAD drafting, 3D modelling, detailing, fabrication coordination</b></div>
      <div class="bd-link"><span>Drawings and clarifications</span><span>Review and sign-off</span></div>
      <div class="bd-box bd-theirs"><span>Your registered engineer</span><b>Statutory certification, structural or mechanical RPEV sign-off</b></div>
    </div>
  </div>
</section>
${ctaBand()}`;
  return page({
    path: '/about/',
    title: 'About Designix Engineering | Pakenham, Victoria',
    description: 'Designix Engineering is a mechanical design, CAD drafting and detailing studio in Pakenham, Victoria, backed by over seven years of hands-on engineering experience.',
    body,
    ld: [crumbs([['Home', '/'], ['About', '/about/']])],
  });
}

/* ------------------------------------------------------------------ SERVICES INDEX */
function servicesIndex() {
  const body = `
${pageHero({ crumbs: [['Home', '/'], ['Services', '/services/']], h: 'Services', lede: 'Eight disciplines, one drawing standard, a fixed price for every job.', photoName: 'engineering-drawing-on-monitor' })}
<section class="svc" aria-label="All services">
  <div class="wrap">${serviceCards(services, { level: 2 })}</div>
</section>
${processSection()}
${ctaBand()}`;
  return page({
    path: '/services/',
    title: 'Services | Mechanical Drafting, Detailing & CAD | Designix Engineering',
    description: 'Mechanical drafting, overflow CAD, structural steel detailing, fabrication coordination, layouts, sheet metal, reverse engineering and technical documentation.',
    body,
    ld: [crumbs([['Home', '/'], ['Services', '/services/']])],
  });
}

/* ------------------------------------------------------------------ SERVICE PAGE */
function servicePage(s, i) {
  const path = `/services/${s.slug}/`;
  const related = [1, 2, 3].map((k) => services[(i + k) % services.length]);
  const detailFaqs = s.detail.map((d, k) => ({ id: `${s.slug}-${k}`, q: d.q, a: d.a }));
  const body = `
${pageHero({ crumbs: [['Home', '/'], ['Services', '/services/'], [s.title, path]], h: esc(s.title), lede: esc(s.lead), photoName: s.photo, photoAlt: s.photoAlt })}
<section class="svc-body" aria-label="Service details">
  <div class="wrap svc-grid">
    <div class="info-card">
      <span class="info-fig">${glyph(s.glyph)}</span>
      <h2 class="info-h">Who it&rsquo;s for</h2>
      <ul class="who">${s.who.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>
    </div>
    <div class="info-card info-card-dark">
      <h2 class="info-h">What you receive</h2>
      <ul class="dl-list">${s.deliver.map((d) => `<li>${icon('check', 18)}<span>${esc(d)}</span></li>`).join('')}</ul>
    </div>
  </div>
  ${detailFaqs.length ? `<div class="wrap svc-more">${faqList(detailFaqs, { headingLevel: 2 })}</div>` : ''}
  <div class="wrap"><p class="bound-line bound-line-light"><strong>Scope.</strong> ${esc(s.limit ?? site.scope)}</p></div>
</section>
<section class="start" aria-labelledby="start-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="start-h" class="sec-h">How to get started.</h2>${cap(`/contact/?service=${encodeURIComponent(s.title)}`, site.cta, { size: 'lg' })}</div>
    <ol class="step-cards">
      <li><span class="ps-n">01</span><b>Send your brief</b><span>Sketches, photos, drawings or specs.</span></li>
      <li><span class="ps-n">02</span><b>Get a fixed price</b><span>Within one business day.</span></li>
      <li><span class="ps-n">03</span><b>Review and release</b><span>Files released for the workshop.</span></li>
    </ol>
  </div>
</section>
<section class="svc svc-related" aria-labelledby="rel-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="rel-h" class="sec-h">More services.</h2><a class="btn-outline" href="/services/">All services${icon('arrow', 16)}</a></div>
    <ul class="cards cards-3">${related.map((r) => serviceCard(r)).join('')}</ul>
  </div>
</section>`;
  return page({
    path,
    title: `${s.title} | Designix Engineering`,
    description: s.meta,
    body,
    ld: [
      crumbs([['Home', '/'], ['Services', '/services/'], [s.title, path]]),
      { '@type': 'Service', name: s.title, description: s.lead, serviceType: s.title, provider: { '@id': `${site.origin}/#business` }, areaServed: { '@type': 'Country', name: 'Australia' }, url: `${site.origin}${path}` },
    ],
  });
}

/* ------------------------------------------------------------------ WHAT WE OFFER */
function offerPage() {
  const body = `
${pageHero({ crumbs: [['Home', '/'], ['What We Offer', '/what-we-offer/']], h: 'What We Offer', lede: 'Three ways to work with Designix, and the specialist capabilities inside them.', photoName: 'steel-staircase-handrails' })}
<section class="svc" aria-labelledby="pk-h">
  <div class="wrap">
    <h2 id="pk-h" class="sec-h sec-h-sm">Packages.</h2>
    <ul class="cards cards-3">${packages.map((p) => `
      <li class="card card-static" id="${p.id}">
        <span class="card-media">${photo(p.photo, p.photoAlt, { sizes: '(max-width: 767px) 100vw, 33vw' })}</span>
        <div class="card-body">
          <h3 class="card-t">${esc(p.title)}</h3>
          <p class="card-lead">${esc(p.lead)}</p>
          <ul class="card-list">${p.items.map((it) => `<li>${icon('check', 16)}<span>${esc(it)}</span></li>`).join('')}</ul>
          <a class="tlink" href="/contact/?service=${encodeURIComponent(p.title)}">Ask about this package${icon('arrow', 18)}</a>
        </div>
      </li>`).join('')}
    </ul>
  </div>
</section>
<section class="spec-sec" aria-labelledby="sp-h">
  <div class="wrap">
    <h2 id="sp-h" class="sec-h sec-h-sm">Specialist capabilities.</h2>
    <ul class="cards cards-glyph">${specialist.map((s) => `
      <li class="card card-static">
        <span class="card-media card-media-glyph">${glyph(s.glyph)}</span>
        <div class="card-body"><h3 class="card-t">${esc(s.title)}</h3><p class="card-d">${esc(s.short)}</p></div>
      </li>`).join('')}
    </ul>
  </div>
</section>
${ctaBand()}`;
  return page({
    path: '/what-we-offer/',
    title: 'What We Offer | Packages & Specialist Capabilities | Designix Engineering',
    description: 'Workshop support, overflow CAD and project coordination packages, plus specialist sheet metal, steel, machinery, conveyor, signage and reverse engineering capabilities.',
    body,
    ld: [crumbs([['Home', '/'], ['What We Offer', '/what-we-offer/']])],
  });
}

/* ------------------------------------------------------------------ PROJECTS */
function projectsPage() {
  const body = `
${pageHero({ crumbs: [['Home', '/'], ['Projects', '/projects/']], h: 'Projects', lede: 'Client-approved case studies will be published here, with permission.' })}
<section class="proj" aria-labelledby="pj-h">
  <div class="wrap proj-grid">
    <div>
      <h2 id="pj-h" class="sec-h">Coming soon.</h2>
      <p class="proj-p">Until then, every part and drawing on this site is an illustrative example of the kind of work Designix produces, labelled as such.</p>
      <a class="tlink" href="/#process">See an illustrative job, brief to release${icon('arrow', 18)}</a>
    </div>
    <figure class="proj-fig">${sheet('pj')}<figcaption>${site.illustrative}: motor mount bracket weldment, Rev B</figcaption></figure>
  </div>
</section>
${ctaBand()}`;
  return page({
    path: '/projects/',
    title: 'Projects | Designix Engineering',
    description: 'Designix Engineering project case studies. Client-approved case studies will be published here with permission.',
    body,
    bodyClass: 'sheet-static',
    ld: [crumbs([['Home', '/'], ['Projects', '/projects/']])],
  });
}

/* ------------------------------------------------------------------ FAQ */
function faqPage() {
  const body = `
${pageHero({ crumbs: [['Home', '/'], ['FAQ', '/faq/']], h: 'Questions', lede: 'Quotes, files, revisions and what we do and don&rsquo;t certify.' })}
<section class="faq faq-page" aria-label="Frequently asked questions">
  <div class="wrap faq-narrow">${faqList(faqs, { headingLevel: 2 })}</div>
</section>
${ctaBand('Still have a question?', `Call <a href="${site.phoneHref}">${site.phone}</a> or send your brief.`)}`;
  return page({
    path: '/faq/',
    title: 'FAQ | Quotes, Files & Certification | Designix Engineering',
    description: 'How quickly quotes arrive, what to send, delivered file formats, CAD standards, revisions, confidentiality and RPEV certification.',
    body,
    ld: [crumbs([['Home', '/'], ['FAQ', '/faq/']]), faqLd(faqs)],
  });
}

/* ------------------------------------------------------------------ CONTACT */
function contactPage() {
  const body = `
<nav class="wrap crumbs crumbs-top" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Contact</li></ol></nav>
${enquiry({ id: 'contact', h: site.cta + '.', lede: 'Tell us about the job and attach what you have. Your fixed-price quote, with scope and turnaround, comes back within one business day.', level: 1, formId: 'c' })}`;
  return page({
    path: '/contact/',
    title: 'Contact & Quote | Designix Engineering, Pakenham VIC',
    description: 'Send your brief and get a fixed-price quote in 1 business day. Call 0491 621 141 or attach your sketches, drawings and files.',
    body,
    bodyClass: 'is-contact',
    ld: [crumbs([['Home', '/'], ['Contact', '/contact/']])],
  });
}

/* ------------------------------------------------------------------ LEGAL (drafts pending client review) */
function legal(kind) {
  const isPrivacy = kind === 'privacy';
  const path = `/${kind}/`;
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Use';
  const sections = isPrivacy ? [
    ['What we collect', 'The details you send through the enquiry form, email, phone or WhatsApp: your name, company, email, phone number, project description and any files you attach.'],
    ['How we use it', 'To prepare your quote, contact you about it and carry out work you engage us for. We do not sell your information.'],
    ['Your files', `Drawings and files you send are used only for your enquiry and project. ${site.confidentiality}`],
    ['Access and correction', `To access or correct your information, or to make a privacy complaint, contact us at ${site.email} or ${site.phone}.`],
  ] : [
    ['About this website', `This website is operated by ${site.legalName}. Information on it is general and may change without notice.`],
    ['Quotes', 'A quote is the only statement of scope, price and turnaround for a job. One business day is our quote turnaround, not a delivery time.'],
    ['Scope of services', site.scope],
    ['Illustrative examples', 'Parts, drawings and projects shown on this website are illustrative examples, not client projects, unless stated otherwise.'],
  ];
  const body = `
${pageHero({ crumbs: [['Home', '/'], [title, path]], h: title, lede: 'Draft wording, awaiting review by Designix Engineering before publication.' })}
<section class="legal" aria-label="${title}">
  <div class="wrap legal-in">${sections.map(([h, p]) => `<h2>${h}</h2><p>${esc(p)}</p>`).join('')}</div>
</section>`;
  return page({ path, title: `${title} | Designix Engineering`, description: `${title} for ${site.legalName}.`, body, ld: [crumbs([['Home', '/'], [title, path]])] });
}

function notFound() {
  const body = `
<section class="nf" aria-labelledby="page-h">
  <div class="wrap nf-in">
    <p class="nf-code" aria-hidden="true">404</p>
    <h1 id="page-h" class="phero-h">This sheet isn&rsquo;t in the set.</h1>
    <p class="phero-lede">The page may have moved. Start from the home page or send us your brief.</p>
    <div class="nf-actions">${cap('/', 'Go to the home page', { ghost: true })}${cap('/contact/', 'Get a quote')}</div>
  </div>
</section>`;
  return page({ path: '/404.html', title: 'Page not found | Designix Engineering', description: 'Page not found.', body });
}

/* ------------------------------------------------------------------ write */
const out = [];
/**
 * Make every internal URL relative to the page, so the site works from a web server root, a subfolder,
 * or opened straight from disk (file://). 404.html keeps root paths: servers show it at any URL depth.
 */
const ROOT_DIRS = 'css|js|img|fonts|services|about|what-we-offer|projects|faq|contact|privacy|terms';
function relativise(rel, html) {
  if (rel === '404.html') return BASE === '/' ? html : html
    .replace(new RegExp(`(["\\s,])\\/(?=(?:${ROOT_DIRS})\\b)`, 'g'), `$1${BASE}`)
    .replace(/href="\/(#[^"]*)?"/g, (_, h = '') => `href="${BASE}${h}"`);
  if (!rel.endsWith('.html')) return html;
  const depth = rel.split('/').length - 1;
  const up = depth ? '../'.repeat(depth) : './';
  return html
    .replace(new RegExp(`(["\\s,])\\/(?=(?:${ROOT_DIRS})\\b)`, 'g'), `$1${up}`)
    .replace(/href="\/(#[^"]*)?"/g, (_, h = '') => `href="${up}${h}"`);
}
/* On file://, folder links would open a directory listing: point them at index.html instead. */
const FILE_LINKS = `<script>if(location.protocol==='file:')document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');if(/^(https?:|mailto:|tel:|#)/.test(h))return;var m=h.match(/^([^?#]*)(.*)$/);if(m[1].slice(-1)==='/'||m[1]==='.'||m[1]==='..'){e.preventDefault();location.href=(m[1].replace(/\\/?$/,'/'))+'index.html'+m[2];}});</script>`;

function write(rel, html) {
  html = relativise(rel, html);
  if (rel.endsWith('.html') && rel !== '404.html') html = html.replace('</body>', `${FILE_LINKS}\n</body>`);
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  out.push(rel);
}
write('index.html', home());
write('about/index.html', about());
write('services/index.html', servicesIndex());
services.forEach((s, i) => write(`services/${s.slug}/index.html`, servicePage(s, i)));
write('what-we-offer/index.html', offerPage());
write('projects/index.html', projectsPage());
write('faq/index.html', faqPage());
write('contact/index.html', contactPage());
write('privacy/index.html', legal('privacy'));
write('terms/index.html', legal('terms'));
write('404.html', notFound());

const urls = out.filter((r) => r !== '404.html').map((r) => '/' + r.replace(/index\.html$/, ''));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.filter((u) => !/privacy|terms/.test(u)).map((u) => `  <url><loc>${site.origin}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', NOINDEX ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`);

// Editorial guard: flag copy that drifts past the brief's length guidelines.
const warn = [];
services.forEach((s) => { const n = words(s.short); if (n < 10 || n > 20) warn.push(`service preview "${s.title}": ${n} words`); });
process.forEach((p) => { const n = words(p.body); if (n < 4 || n > 20) warn.push(`process step "${p.title}": ${n} words`); });
faqs.forEach((f) => { const n = words(f.a); if (n < 15 || n > 60) warn.push(`FAQ "${f.q}": ${n} words`); });
console.log(`Built ${out.length} files${NOINDEX ? ' (noindex)' : ''}.`);
if (warn.length) console.log('Copy length notes:\n  ' + warn.join('\n  '));
