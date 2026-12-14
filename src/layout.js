import { CONFIG as C } from './config.js';
import { ico } from './icons.js';
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const tel = `tel:${C.phoneTel}`;

export const LOGO = `<img class="brand-logo" src="/img/logo-light-360.webp" srcset="/img/logo-light-360.webp 360w, /img/logo-light-720.webp 720w" sizes="150px" width="360" height="124" alt="HolzArt Schreinerei &amp; Innenausbau">`;

export function rings(n = 15) {
  let o = '';
  for (let i = 1; i <= n; i++) {
    const rx = 18 + i * 17 + Math.sin(i * 1.7) * 5, ry = 14 + i * 13 + Math.cos(i * 1.3) * 5;
    o += `<ellipse class="ring" cx="${(260 + Math.sin(i) * 3).toFixed(1)}" cy="${(250 + Math.cos(i * 1.1) * 3).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${(-14 + i * 0.9).toFixed(1)} 260 250)"/>`;
  }
  return `<svg class="rings" viewBox="0 0 520 500" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.4">${o}</g></svg>`;
}

export function schemaBlocks(p) {
  const org = { '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': `${C.siteUrl}/#org`, name: C.name, url: C.siteUrl, image: `${C.siteUrl}/icon.svg`, telephone: C.phoneDisplay, email: C.email,
    description: 'Schreinerei und Innenausbau in Mering: Möbel nach Maß, Einbauschränke, Türen, Wandverkleidungen und Treppen.',
    address: { '@type': 'PostalAddress', streetAddress: C.street, postalCode: C.zip, addressLocality: C.city, addressRegion: C.region, addressCountry: C.country },
    areaServed: C.places.map((x) => x[0]) };
  const out = [org];
  if (p.path !== '/') out.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Startseite', '/'], ...(p.crumbs || [])].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: C.siteUrl + c[1] })) });
  if (p.service) out.push({ '@context': 'https://schema.org', '@type': 'Service', name: p.service.title, serviceType: p.service.title, provider: { '@id': `${C.siteUrl}/#org` }, areaServed: 'Mering und Umgebung', description: p.service.desc });
  if (p.faq) out.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } })) });
  return out.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
}

export function renderHead(p) {
  const url = C.siteUrl + p.path;
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<script>document.documentElement.classList.add("js")</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
${C.staging || p.noindex ? '<meta name="robots" content="noindex, nofollow">' : '<meta name="robots" content="index, follow">'}
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:locale" content="de_DE"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:url" content="${url}"><meta name="twitter:card" content="summary">
<meta name="theme-color" content="#14100C">
<link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="icon" href="/favicon.ico" sizes="any"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/montserrat-700-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/icons.css">
<link rel="stylesheet" href="/css/main.css">
${p.home ? '<link rel="preload" as="image" href="/img/work-sideboard-1100.webp" imagesrcset="/img/work-sideboard-640.webp 640w, /img/work-sideboard-1100.webp 1100w" imagesizes="(min-width:1000px) 56vw, 100vw" fetchpriority="high">\n<link rel="stylesheet" href="/css/home.css">' : ''}
${schemaBlocks(p)}
</head>`;
}

const NAV = [['/leistungen/moebel-nach-mass/', 'Möbel nach Maß'], ['/leistungen/einbauschraenke/', 'Einbauschränke'], ['/leistungen/innenausbau/', 'Innenausbau'], ['/leistungen/treppen/', 'Treppen'], ['/ablauf-kosten/', 'Ablauf & Kosten']];
export const SERV = NAV.slice(0, 4);

export function renderHeader(cur) {
  const on = (h) => (cur === h ? ' aria-current="page"' : '');
  return `<body${cur === '/' ? ' class="is-home"' : ''}>
<a class="skip" href="#main">Zum Inhalt springen</a>
<div class="prog" id="prog" aria-hidden="true"></div>
<header class="hd" id="hd">
  <div class="wrap hd-in">
    <a class="brand" href="/" aria-label="${C.short} Schreinerei, zur Startseite">${LOGO}</a>
    <nav class="nav" id="nav" aria-label="Hauptnavigation">
      <ul>${NAV.map((n) => `<li><a href="${n[0]}"${on(n[0])}>${n[1].replace('&', '&amp;')}</a></li>`).join('')}</ul>
      <a class="nav-tel" href="${tel}">Tel. ${C.phoneDisplay}</a>
      <a class="btn" href="/kontakt/" data-anim="magnetic">Anfrage senden</a>
    </nav>
    <button class="burger" id="burger" aria-expanded="false" aria-controls="nav" aria-label="Menü öffnen"><span></span><span></span></button>
  </div>
</header>`;
}

export function renderFooter() {
  return `<footer class="ft">
  <div class="wrap ft-in">
    <div class="ft-brand"><a class="brand" href="/" aria-label="Zur Startseite">${LOGO}</a>
      <ul class="ft-c"><li>${ico('pin')}<span>${C.street}<br>${C.zip} ${C.city}</span></li><li>${ico('phone')}<a href="${tel}">Tel. ${C.phoneDisplay}</a></li><li>${ico('mail')}<a href="mailto:${C.email}">${C.email}</a></li></ul></div>
    <div><h2 class="ft-h">Leistungen</h2><ul>${SERV.map((n) => `<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}</ul></div>
    <div><h2 class="ft-h">Unternehmen</h2><ul><li><a href="/ablauf-kosten/">Ablauf &amp; Kosten</a></li><li><a href="/kontakt/">Kontakt</a></li><li><a href="/impressum/">Impressum</a></li><li><a href="/datenschutz/">Datenschutz</a></li></ul></div>
    <div><h2 class="ft-h">Einsatzgebiet</h2><p>${C.places.map((x) => x[0]).join(', ')} und Umgebung.</p></div>
  </div>
  <div class="wrap ft-bot"><span>&copy; ${new Date().getFullYear()} ${C.name}</span></div>
</footer>
<script src="/vendor/gsap.min.js" defer></script>
<script src="/vendor/ScrollTrigger.min.js" defer></script>
<script src="/js/site.config.js"></script>
<script src="/js/main.js" defer></script>
<script src="/js/tools.js" defer></script>
<script src="/js/forms.js" defer></script>
</body>
</html>`;
}
