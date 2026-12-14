# HolzArt Schreinerei & Innenausbau: website (static HTML/CSS/JS)
10 pages. `node build.mjs` generates `site/` from `src/`. Status: built, awaiting design review (Prompt 4 not run). Staging: noindex + robots disallow.
```
node build.mjs
php -S localhost:8850 -t site src/router.php     # preview (launch config "holzart-site", port 8850; run from D:\FutureMads\e-wola with paths "HolzArt Schreinerei/site" and "HolzArt Schreinerei/src/router.php")
```
Edit: `src/config.js` (data, price ranges, area), `src/pages.js` (copy, illustrations, pages), `src/layout.js` (header/footer/schema), `site/css/main.css`, `site/js/*.js`.
Before go-live: real phone with prefix, e-mail, domain, owner and Impressum identifiers, legal review, real photos and logo, confirm services/prices/area, set `staging:false`, `formEndpoint:'/api/contact.php'` plus `api/config.php`. Without endpoint the form only forwards to /danke/ (nothing is sent).

## v2 redesign (2026-11-30)
Style reference: smartduke.studio "Demeure" (interior design): dark warm palette, light serif display type, full-bleed photo hero with scroll-scrubbed sequence (empty room -> oak fit-out -> furnished), photo cards, count-up stats, pinned wood palette.
Images: 16 realistic ChatGPT photos (originals in `src/photos-original/`, web files via `python docs/prep_photos.py`, sizes in `src/photo-dims.json`). Illustrations removed. Photos are AI-generated illustrations of typical work, not the client's own projects: replace with real photos before go-live.
