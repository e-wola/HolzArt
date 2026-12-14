# Prompt 4 audit (run 2026-12-14 after user approval)

State: audited, NOT production-ready (blockers below). Preview: `php -S localhost:8850 -t site src/router.php` (launch config `holzart-site`).

## Tested (in-app Browser pane, local php server)
- Static (docs/audit-static.mjs): 11 pages, 1 h1 each, titles <=65, no duplicate titles/descriptions, canonical on all, all images have alt + width/height, no broken internal href/src, JSON-LD parses (LocalBusiness, BreadcrumbList, Service, FAQPage). Only 404/danke have short descriptions (both noindex).
- Widths 320/375/390/768/1024/1440 x 10 pages (iframes): no horizontal overflow, 1 h1, no broken images. Only sub-40px targets: radio inputs (wrapped in large labels) and range sliders (fixed below to 44px min-height).
- Contact form: step flow, per-field validation (PLZ, name, phone, e-mail format, consent), valid submit redirects to /danke/ (preview only, no real submission).
- Home tools: cost estimator (qty + type change the range), before/after slider, wood tabs (aria-selected), hotspots + Escape reset, FAQ details, mobile menu open/close (aria-expanded, Esc, body scroll lock), skip link, :focus-visible, lang=de.
- Perf (lab, unthrottled localhost, not Lighthouse): first run LCP 2412 ms (hero image, DCL 2048 ms), CLS 0; after hero preload + versioned home.css: LCP 472 ms, DCL 405 ms, CLS 0 (warm cache, so optimistic). Home weight ~814 KB over 22 requests; gsap + ScrollTrigger deferred.

## Fixed in this run
- Hero image preload (imagesrcset, fetchpriority high) on home; home.css cache-busting hash; range slider touch height 44px; Impressum meta description lengthened.
- Earlier today (user request): Montserrat Bold headings, no serif, logo from logo-options, mobile burger fixed top-right.

## NOT tested / assumptions
- No Lighthouse, no network/CPU throttling, no real-device touch test, no screen-reader pass, prefers-reduced-motion only checked in CSS/JS source (not emulated), 320px and 1440 only via iframe metrics (no visual screenshots of every page).
- Form posts nowhere (formEndpoint null); api/contact.php is not configured or tested.

## Production blockers (need client)
- Phone number has no prefix; e-mail, domain, prices, service area are dummy values; Impressum identifiers (owner, register, USt-ID) missing; legal pages are drafts needing legal review; robots.txt is Disallow + noindex while staging:true (flip config.staging at go-live); form not connected; photos are AI images (replace with real work photos).
