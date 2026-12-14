# Build notes
Design: warm paper (#F1EADB), walnut (#2E1F15), oak (#B9742F/#8A5120). Fraunces (display, serif) + Archivo (text), both local woff2. Signature elements: annual-ring SVG motif (ellipses, no grid), arch-shaped frames, pinned horizontal Holzarten strip with drawn wood-grain swatches, stacking process cards, row-style service index. No grid/line-pattern backgrounds (checked: no linear-gradient in CSS).
Logo: code-drawn demo mark (rings in a circle) + wordmark, `site/icon.svg`. Replace with client logo when supplied.
Images: none via ChatGPT (not run, token budget). All visuals are code-drawn SVG illustrations (`src/pages.js` ILL). Real photos needed before go-live.
GSAP animations (named in `site/js/main.js`): 1 hero-word-rise (CSS), 2 ring-draw (ScrollTrigger scrub), 3 species-pin-scroll (pinned horizontal, >=900px), 4 process-stack (sticky + scale), 5 fade-rise-stagger, 6 price-count-up (tools.js), 7 magnetic-button, 8 arch-clip-reveal.
Tool: Richtwert-Rechner (5 item types x 3 materials, ranges in `src/config.js`). Form: 3 steps, validation, honeypot, `site/api/contact.php` (needs api/config.php).
