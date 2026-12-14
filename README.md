# HolzArt Schreinerei & Innenausbau

Website for **HolzArt**, a carpentry workshop in Mering near Augsburg (Bavaria) that builds made-to-measure furniture, fitted wardrobes, interior doors, wall panelling and stairs. The site is in German and is built as a web design case study by [E-WOLA](https://www.e-wola.de).

**Live preview:** https://e-wola.github.io/HolzArt/

## What the site is for

A local craft business gets most of its work through trust and a clear first step. The site is designed around one goal: get a visitor from "I need a built-in wardrobe / a staircase" to a short enquiry for a measuring appointment (*Aufmaß*).

- Explains in plain language what HolzArt builds and how an order works, from first idea to installation.
- Gives an honest cost orientation before the first call (live rough-price estimator), so only serious enquiries arrive.
- Makes the enquiry easy: three short steps, no long form, phone number always one tap away on mobile.
- Is written to be found locally ("Schreinerei Mering", "Möbel nach Maß", "Einbauschränke", "Treppen") with one page per service.

## Pages

| Page | Purpose |
|---|---|
| Home | Story, hotspots on a sideboard (details that matter), before/after slider, wood types, services, rough price estimator, process, FAQ, enquiry CTA |
| Möbel nach Maß, Einbauschränke, Innenausbau, Treppen | One landing page per service: what is included, process, FAQ, enquiry link |
| Ablauf & Kosten | How an order works and what ranges to expect, with the estimator |
| Kontakt | Three-step enquiry form (project, postcode, contact details) |
| Danke, Impressum, Datenschutz, 404 | Thank-you page and German legal pages (drafts) |

## Features

- Responsive from 320 px to 1440 px, mobile menu pinned top right, text first and image after on phones
- Interactive tools in plain JavaScript: hotspots, before/after slider, wood tabs, rough price estimator, 3-step form with validation
- Scroll animation with GSAP (respects `prefers-reduced-motion`)
- Montserrat Bold headings, Archivo body text, no serif fonts, own logo
- One button system (primary, outline, light-on-dark) with icons, plus a single line-icon set used across hero, services, process, forms, contact and footer
- Redesigned three-step enquiry form: choice tiles with icons, labelled progress, inline validation
- SEO: one H1 per page, unique titles and descriptions, canonical URLs, JSON-LD (LocalBusiness, Service, FAQPage, BreadcrumbList), sitemap
- Fast by design: static HTML, WebP images, preloaded hero image, deferred scripts

## Status

Audited, **not production-ready**. The business data is sample data and must be replaced by the client before go-live:

- phone number (no prefix), e-mail, domain, prices and service area
- Impressum details and a legal review of the Impressum and privacy pages
- the enquiry form is not connected to a mail endpoint (`site/api/contact.php` is prepared)
- photos are AI-generated illustrations of typical work and should be replaced by real project photos
- search engines are blocked (`staging: true` in `src/config.js`) until go-live

The audit report is in `docs/04-audit.md`.

## Working with the code

The site is static. `src/` generates `site/` with Node:

```
node build.mjs                                   # build into ./site
php -S localhost:8850 -t site src/router.php     # local preview
bash deploy-pages.sh                             # publish to GitHub Pages (branch gh-pages)
```

| Path | Content |
|---|---|
| `src/config.js` | Business data, price ranges, service area, switches |
| `src/pages.js` | Copy and page structure |
| `src/layout.js` | Header, footer, meta tags, schema |
| `site/css`, `site/js` | Styles and scripts |
| `site/api/` | Prepared contact form endpoint (PHP, not active) |
| `docs/` | Features, sitemap, build notes, audit |
| `logo-options/` | Logo files and favicons |
