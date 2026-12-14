import { CONFIG as C } from './config.js';
import { esc, tel, rings, SERV } from './layout.js';
import { ico } from './icons.js';
const SIC = { 'moebel-nach-mass': 'sideboard', einbauschraenke: 'cabinet', innenausbau: 'door', treppen: 'stairs' };
const TIC = { 'moebel-nach-mass': 'sideboard', einbauschraenke: 'cabinet', innenausbau: 'door', treppen: 'stairs', unsicher: 'chat' };
const STIC = ['chat', 'ruler', 'doc', 'tools'];

// ---------- Photos (ChatGPT-generated, realistic; originals in src/photos-original, web files via docs/prep_photos.py) ----------
import fs from 'node:fs';
const DIMS = JSON.parse(fs.readFileSync(new URL('./photo-dims.json', import.meta.url), 'utf8'));
export const pic = (n, alt = '', o = {}) => {
  const [w0, h0, k] = DIMS[n], ws = k === 'wide' ? [720, 1280, 1600] : [640, 1100], top = ws[ws.length - 1];
  return `<img class="${o.cls || 'ph'}" src="/img/${n}-${top}.webp" srcset="${ws.map((x) => `/img/${n}-${x}.webp ${x}w`).join(', ')}" sizes="${o.sizes || '(min-width:900px) 50vw, 100vw'}" width="${top}" height="${Math.round((top * h0) / w0)}" alt="${esc(alt)}" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};
const PH = { moebel: 'work-sideboard', schrank: 'work-dachschraege', paneele: 'work-wandverkleidung', treppe: 'work-treppe' };
export const ill = (k, label = '') => pic(PH[k], label, { cls: 'ill', sizes: '(min-width:900px) 380px, 80vw' });

const WOODS = [
  ['Eiche', '#C79A5B', '#8F6430', 'Hart, belastbar und mit lebendiger Maserung. Der Klassiker für Tische, Schränke und Treppen.'],
  ['Buche', '#D9AE86', '#A67450', 'Helle, ruhige Zeichnung. Gut für Möbel, Regale und Kinderzimmer.'],
  ['Nussbaum', '#6E4A33', '#3C2517', 'Dunkel und warm, mit feiner Maserung. Wirkt in Wohn- und Essbereichen edel.'],
  ['Esche', '#DCC28E', '#A98A4E', 'Hell, zäh und deutlich gezeichnet. Passt zu modernen, offenen Räumen.'],
  ['Kirsche', '#B5683F', '#7A3E22', 'Dunkelt mit dem Licht nach und bekommt über die Jahre Tiefe.'],
  ['Lärche', '#CF9A5C', '#9B6431', 'Harzreich und lebendig, für Verkleidungen, Decken und Wandpaneele.'],
];

// ---------- Services ----------
export const SERVICES = [
  { slug: 'moebel-nach-mass', ill: 'moebel', title: 'Möbel nach Maß', nav: 'Möbel nach Maß', short: 'Esstische, Sideboards, Regale und Schreibtische, passend zu Raum, Nutzung und Geschmack.',
    h1: 'Möbel nach <em>Maß</em> aus der Schreinerei in Mering', meta: 'Möbel nach Maß aus der Schreinerei in Mering: Esstisch, Sideboard, Regal und Schreibtisch, gefertigt für Ihren Raum. Jetzt Termin zum Aufmaß anfragen.',
    intro: 'Ein Möbelstück, das exakt in die Nische, unter die Schräge oder an die Wand passt, spart Platz und wirkt ruhiger als jede Stangenware. Wir planen mit Ihnen Maße, Holz und Details und fertigen in der Werkstatt in Mering.',
    list: [['Esstische und Bänke', 'Von der schmalen Küchenbank bis zur langen Tafel, mit Kanten, Beinen und Oberflächen nach Ihrer Nutzung.'], ['Sideboards und Wohnwände', 'Geschlossene Fronten, offene Fächer und saubere Kabelführung für Technik.'], ['Regale und Wandboards', 'Raumhoch, unter der Schräge oder als schlankes Bücherregal, belastbar ausgelegt.'], ['Schreibtische und Arbeitsplätze', 'Höhe, Tiefe und Ablagen passend zu Ihrem Arbeitsstil und dem Raum.']],
    mats: 'Beschichtete Platten für wirtschaftliche Lösungen, Furnier für ruhige, edle Flächen, Massivholz für Tische und stark beanspruchte Teile. Oberflächen geölt oder lackiert.',
    faq: [['Wie lange dauert ein Möbelstück nach Maß?', 'Das hängt vom Umfang ab. Einfache Regale sind schneller fertig als ein Esstisch aus Massivholz. Den voraussichtlichen Zeitraum nennen wir Ihnen im Angebot.'], ['Kann ich eine eigene Skizze oder ein Foto mitbringen?', 'Ja. Eine Skizze, ein Foto oder ein Maßband-Foto der Nische reicht für den Start. Das genaue Aufmaß machen wir vor Ort.'], ['Welches Holz passt zu welcher Nutzung?', 'Für Tische eignen sich harte Hölzer wie Eiche oder Esche, für Regale auch Buche oder Furnierplatten. Wir beraten Sie bei der Auswahl.']] },
  { slug: 'einbauschraenke', ill: 'schrank', title: 'Einbauschränke & Ankleiden', nav: 'Einbauschränke', short: 'Schränke bis unter die Decke, in Dachschrägen und Nischen: jeder Zentimeter wird nutzbar.',
    h1: 'Einbauschränke und Ankleiden <em>bis ins Detail</em> geplant', meta: 'Einbauschränke nach Maß in Mering: Dachschrägen, Nischen, Ankleiden und Garderoben. Aufmaß vor Ort, Fertigung und Montage aus einer Hand.',
    intro: 'Dachschrägen, Nischen und schiefe Wände sind für Standardschränke ein Problem, für uns Alltag. Wir messen vor Ort, planen die Innenaufteilung nach Ihrem Bedarf und montieren fugenarm bis an Decke und Wand.',
    list: [['Schränke unter der Dachschräge', 'Auch niedrige Bereiche werden zu Stauraum, mit Auszügen oder Türen.'], ['Ankleidezimmer', 'Kleiderstangen, Schubladen, Schuhfächer und Beleuchtung, geplant nach Ihrer Garderobe.'], ['Garderoben und Flurschränke', 'Schmal, tief oder geschlossen: damit der Eingangsbereich aufgeräumt bleibt.'], ['Schiebetüren', 'Platzsparende Lösungen für Schlafzimmer, Nischen und Abstellräume.']],
    mats: 'Korpus aus beschichteter Platte oder Furnier, Fronten in Furnier, Lack oder Massivholz. Beschläge von Markenherstellern, mit sanftem Einzug auf Wunsch.',
    faq: [['Passt ein Einbauschrank auch unter eine Dachschräge?', 'Ja. Genau dafür messen wir vor Ort. Der Schrank wird an die Schräge angepasst, sodass kaum ungenutzte Spalten bleiben.'], ['Kann der Schrank später umgebaut werden?', 'Die Innenaufteilung planen wir flexibel, etwa mit versetzbaren Böden, damit der Schrank mit Ihren Anforderungen mitwächst.'], ['Übernehmen Sie auch Elektrik und Beleuchtung?', 'Beleuchtung im Schrank können wir vorbereiten. Den elektrischen Anschluss führt ein Elektrofachbetrieb aus, den wir bei Bedarf einbinden.']] },
  { slug: 'innenausbau', ill: 'paneele', title: 'Innenausbau, Türen & Wandverkleidung', nav: 'Innenausbau', short: 'Innentüren, Wandpaneele, Deckenverkleidungen und Einbauten, die einen Raum fertig wirken lassen.',
    h1: 'Innenausbau, der Räume <em>fertig</em> wirken lässt', meta: 'Innenausbau in Mering: Innentüren, Wandverkleidungen, Holzpaneele und Deckenelemente von der Schreinerei. Planung, Fertigung und Einbau aus einer Hand.',
    intro: 'Türen, Wandverkleidungen und Einbauten entscheiden, ob ein Raum zusammenpasst. Wir stimmen Holz, Fugenbild und Details aufeinander ab und bauen so ein, dass es ruhig und sauber aussieht.',
    list: [['Innentüren und Zargen', 'Neue Türen, Anpassungen im Bestand oder Sondermaße. Auf Wunsch mit schlankem Rahmen.'], ['Wandverkleidungen und Paneele', 'Lattenverkleidungen, Akustikpaneele und Nischen, die Wände strukturieren.'], ['Decken- und Dachausbau', 'Holzdecken, Verkleidungen von Balken und Ausbau unter dem Dach.'], ['Fensterbänke und Einbauten', 'Sitzbänke am Fenster, Heizkörperverkleidungen und Abschlüsse nach Maß.']],
    mats: 'Furnier, Massivholz oder lackierte Platten. Oberflächen geölt, gewachst oder lackiert, immer passend zu Nutzung und Raumlicht.',
    faq: [['Können Sie Türen im Bestand austauschen?', 'Ja. Wir messen die vorhandene Öffnung und Zarge und fertigen passend. Je nach Zustand der Wand sind kleine Anpassungen nötig.'], ['Sind Wandpaneele auch für Mietwohnungen geeignet?', 'Ja, wenn der Vermieter zustimmt. Es gibt Systeme, die ohne tiefe Eingriffe montiert werden und sich später entfernen lassen.'], ['Wie pflegeleicht sind Holzoberflächen?', 'Geölte Oberflächen lassen sich später auffrischen, lackierte sind unempfindlicher gegen Flecken. Wir geben Ihnen Pflegehinweise mit.']] },
  { slug: 'treppen', ill: 'treppe', title: 'Treppen & Geländer', nav: 'Treppen', short: 'Neue Holztreppen, Stufenerneuerung und Geländer, sicher, solide und passend zum Haus.',
    h1: 'Holztreppen und Geländer, <em>solide</em> und passend', meta: 'Treppen und Geländer aus Holz in Mering: Treppenrenovierung, neue Stufen und Handläufe. Aufmaß vor Ort, Fertigung in der Werkstatt, Montage.',
    intro: 'Eine Treppe wird täglich benutzt und prägt den Eingang. Ob neue Stufen auf der vorhandenen Konstruktion oder eine komplett neue Treppe: wir planen sicher, tragfähig und passend zum Haus.',
    list: [['Stufen erneuern', 'Abgelaufene Stufen werden durch neue Holzstufen auf der bestehenden Treppe ersetzt.'], ['Neue Holztreppen', 'Gerade, gewendelt oder mit Podest, geplant nach Raum und Geschosshöhe.'], ['Geländer und Handläufe', 'Aus Holz, mit Stäben oder Glasfüllung, nach den geltenden Vorgaben.'], ['Treppenverkleidungen', 'Setz- und Trittstufen, Wangen und Abschlüsse für ein einheitliches Bild.']],
    mats: 'Eiche, Buche und Esche für Stufen, Handläufe aus Massivholz. Oberflächen robust geölt oder lackiert.',
    faq: [['Muss die ganze Treppe raus, wenn sie knarrt oder abgenutzt ist?', 'Nicht unbedingt. Häufig genügt es, Stufen zu erneuern oder zu verstärken. Wir schauen uns die Konstruktion vor Ort an.'], ['Welche Vorgaben gelten für Geländer?', 'Für Höhe und Stababstand gelten Vorschriften. Wir planen so, dass sie eingehalten werden, und sprechen Besonderheiten mit Ihnen ab.'], ['Wie lange dauert eine Treppenrenovierung?', 'Je nach Umfang meist nur einige Tage vor Ort. Den Zeitplan stimmen wir mit Ihnen ab, damit Sie Ihr Haus weiter nutzen können.']] },
];

const MATP = { 'moebel-nach-mass': ['wood-nussbaum', 'Nussbaum-Holz mit feiner Maserung'], einbauschraenke: ['wood-eiche', 'Eichenholz mit ruhiger Maserung'], innenausbau: ['wood-esche', 'Eschenholz mit heller Maserung'], treppen: ['wood-buche', 'Buchenholz mit gleichmäßiger Maserung'] };
const STEPS = [
  ['Erstgespräch', 'Sie schildern Ihr Vorhaben, am Telefon, per Formular oder in der Werkstatt. Wir klären Wünsche, Budgetrahmen und Zeitplan.'],
  ['Aufmaß und Entwurf', 'Wir messen vor Ort und erstellen einen Entwurf mit Maßen, Holzart und Innenaufteilung. Sie sehen, was entsteht, bevor wir sägen.'],
  ['Festes Angebot', 'Sie erhalten ein verbindliches Angebot mit Leistungsumfang und Termin. Es gibt keine Überraschungen am Ende.'],
  ['Fertigung und Montage', 'Wir fertigen in der Werkstatt in Mering, montieren bei Ihnen und räumen auf. Zum Schluss gehen wir alles gemeinsam durch.'],
];
const GFAQ = [
  ['Was kostet ein Möbelstück nach Maß?', 'Das hängt von Größe, Material und Ausstattung ab. Mit dem Richtwert-Rechner auf der Seite „Ablauf & Kosten" bekommen Sie eine erste Spanne. Ein verbindliches Angebot erstellen wir nach dem Aufmaß.'],
  ['In welchem Umkreis arbeiten Sie?', 'Wir arbeiten in Mering und im Umkreis, unter anderem in Kissing, Friedberg, Augsburg, Königsbrunn und Aichach. Bei größeren Vorhaben sprechen Sie uns auch für weitere Orte an.'],
  ['Ist das Aufmaß kostenlos?', 'Das klären wir bei der Terminvereinbarung. Wir sagen Ihnen vorher, was Aufmaß und Entwurf umfassen und was dafür anfällt.'],
  ['Montieren Sie auch, oder liefern Sie nur?', 'Wir übernehmen Planung, Fertigung und Montage aus einer Hand. So gibt es nur einen Ansprechpartner.'],
];

const faqBlock = (faq) => `<section class="sec"><div class="wrap narrow"><p class="eyebrow rv">Häufige Fragen</p><h2 class="h2 rv">Gut zu wissen</h2><div class="faq">${faq.map((f, i) => `<details class="rv"${i === 0 ? ' open' : ''}><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</div></div></section>`;
const cta = (t = 'Ihr Vorhaben besprechen?', p = 'Schreiben Sie uns kurz, was Sie vorhaben. Wir melden uns und vereinbaren einen Termin zum Aufmaß.') => `<section class="cta"><div class="wrap cta-in"><div><h2 class="h2 rv">${t}</h2><p class="rv">${p}</p></div><div class="cta-b rv"><a class="btn btn-l" href="/kontakt/" data-anim="magnetic">Anfrage senden</a><a class="btn btn-ghost" href="${tel}">Tel. ${C.phoneDisplay}</a></div></div></section>`;
const crumbs = (...c) => `<nav class="crumbs" aria-label="Brotkrumen"><a href="/">Startseite</a>${c.map((x) => ` / ${x[1] ? `<a href="${x[1]}">${x[0]}</a>` : `<span aria-current="page">${x[0]}</span>`}`).join('')}</nav>`;
const stepsHtml = (cls = '') => `<ol class="steps ${cls}">${STEPS.map((s, i) => `<li class="step"><div class="step-in"><span class="step-n">0${i + 1}</span><h3><span class="ic">${ico(STIC[i])}</span>${s[0]}</h3><p>${s[1]}</p></div></li>`).join('')}</ol>`;

function home() {
  const woodMeta = [[4, 3, 'Tische, Schränke, Treppen'], [4, 4, 'Möbel, Regale, Kinderzimmer'], [3, 1, 'Wohn- und Essbereiche'], [4, 5, 'Moderne, offene Räume'], [3, 2, 'Möbel mit Patina'], [2, 3, 'Wand, Decke, Verkleidung']];
  const slugs = ['eiche', 'buche', 'nussbaum', 'esche', 'kirsche', 'laerche'];
  const dots = (n) => Array.from({ length: 5 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
  const body = `
<section class="hx-hero" aria-labelledby="hx-h1">
  <div class="wrap hx-hero-in">
    <div class="hx-copy">
      <p class="eyebrow hx-eb">Schreinerei &amp; Innenausbau · Mering</p>
      <h1 id="hx-h1" class="hx-h1 is-split-src" data-split>Schreinerei in Mering: Möbel, die <em>genau</em> passen.</h1>
      <p class="lead hx-lead">Wir messen bei Ihnen auf den Millimeter, bauen in der eigenen Werkstatt und montieren selbst. Ein Ansprechpartner vom ersten Strich bis zur Übergabe.</p>
      <div class="hx-cta"><a class="btn" href="/kontakt/" data-anim="magnetic">Termin zum Aufmaß anfragen</a><a class="btn btn-ghost btn-calc" href="#hx-est">Richtwert berechnen</a><a class="hx-call" href="${tel}">${ico('phone')}<span><small>Lieber anrufen?</small><b>${C.phoneDisplay}</b></span></a></div>
      <ul class="hx-trust" aria-label="Das erwartet Sie"><li>${ico('ruler')}Aufmaß vor Ort</li><li>${ico('tools')}Eigene Werkstatt</li><li>${ico('home')}Montage inklusive</li></ul>
    </div>
    <figure class="hx-fig" id="hx-fig">
      ${pic('work-sideboard', 'Sideboard aus Nussbaum-Furnier mit geschlossenen Fronten vor heller Wand', { cls: 'hx-img', sizes: '(min-width:1000px) 56vw, 100vw', eager: true })}
      <svg class="hx-dim" viewBox="0 0 1000 667" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <g class="hx-dl" fill="none" stroke="#F6EEDD" stroke-width="2" vector-effect="non-scaling-stroke">
          <path pathLength="1" d="M134 262 H922"/><path pathLength="1" d="M134 250 V274 M922 250 V274"/>
          <path pathLength="1" d="M962 288 V646"/><path pathLength="1" d="M950 288 H974 M950 646 H974"/>
        </g>
      </svg>
      <span class="hx-tag hx-tag-w">3.420 mm</span><span class="hx-tag hx-tag-h">740 mm</span>
      <button class="hx-pin" style="--x:33%;--y:62%" aria-expanded="false" aria-controls="hx-n1"><span class="sr">Detail: Front</span><i></i></button>
      <button class="hx-pin" style="--x:48%;--y:64%" aria-expanded="false" aria-controls="hx-n2"><span class="sr">Detail: Fuge</span><i></i></button>
      <button class="hx-pin" style="--x:81%;--y:90%" aria-expanded="false" aria-controls="hx-n3"><span class="sr">Detail: Fuß</span><i></i></button>
      <div class="hx-notes" aria-live="polite">
        <p class="hx-note" id="hx-n1" hidden><b>Front aus Furnier</b>Die Maserung läuft über beide Türen durch. Wir legen die Blätter vor dem Zuschnitt zusammen.</p>
        <p class="hx-note" id="hx-n2" hidden><b>Gleichmäßige Fuge</b>Zwischen den Fronten bleibt ein ruhiger, gleich breiter Spalt, auch wenn der Boden nicht ganz gerade ist.</p>
        <p class="hx-note" id="hx-n3" hidden><b>Massive Füße</b>Schlanke, leicht angeschrägte Beine aus Massivholz tragen den Korpus und lassen Licht darunter.</p>
        <p class="hx-note hx-note-0" id="hx-n0"><b>Tippen Sie auf die Punkte</b>Drei Details, auf die wir bei jedem Möbel achten.</p>
      </div>
      <svg class="hx-badge" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><defs><path id="hxc" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0"/></defs><circle cx="60" cy="60" r="58" fill="#8A5120"/><text><textPath href="#hxc" fill="#F6EEDD" font-size="11.4" font-weight="600" letter-spacing="2.6">AUFMASS · FERTIGUNG · MONTAGE · </textPath></text><circle cx="60" cy="60" r="20" fill="none" stroke="#F6EEDD" stroke-width="1.6"/><circle cx="60" cy="60" r="12" fill="none" stroke="#F6EEDD" stroke-width="1.6"/><circle cx="60" cy="60" r="4.5" fill="#F6EEDD"/></svg>
    </figure>
  </div>
  <div class="wrap"><ul class="hx-ticker" aria-label="Leistungen"><li>${ico('sideboard')}Möbel nach Maß</li><li>${ico('cabinet')}Einbauschränke</li><li>${ico('door')}Innentüren</li><li>${ico('wood')}Wandverkleidung</li><li>${ico('stairs')}Treppen &amp; Geländer</li></ul></div>
</section>

<section class="hx-sec hx-reveal" aria-labelledby="hx-h-reveal">
  <div class="wrap hx-reveal-in">
    <div class="hx-reveal-t"><p class="eyebrow rv">Vorher, nachher</p><h2 class="h2 rv" id="hx-h-reveal">Aus einem leeren Raum wird ein <em>Zuhause</em>.</h2><p class="lead rv">Ziehen Sie den Regler. Ein Raum entsteht in drei Schritten: Aufmaß, Holz, Einbau. Wir bauen, was zu Wand, Licht und Ihrem Alltag passt.</p></div>
    <div class="hx-cmp" id="hx-cmp" style="--p:50%">
      ${pic('stage3-furnished', 'Fertig eingerichteter Wohnraum mit Holzeinbauten', { cls: 'hx-cmp-i', sizes: '(min-width:1000px) 60vw, 100vw' })}
      ${pic('stage1-shell', 'Leerer Rohbau-Raum vor dem Ausbau', { cls: 'hx-cmp-i hx-cmp-top', sizes: '(min-width:1000px) 60vw, 100vw' })}
      <span class="hx-cmp-l hx-cmp-l1">Vorher</span><span class="hx-cmp-l hx-cmp-l2">Nachher</span>
      <span class="hx-cmp-bar" aria-hidden="true"><i></i></span>
      <input class="hx-cmp-r" type="range" min="3" max="97" value="50" aria-label="Vorher-Nachher-Regler: Anteil des leeren Raums">
    </div>
  </div>
</section>

<section class="hx-wood" id="hx-wood" aria-labelledby="hx-h-wood">
  <div class="wrap hx-wood-in">
    <div class="hx-wood-t"><p class="eyebrow rv">Holz-Labor</p><h2 class="h2 rv" id="hx-h-wood">Welches Holz passt zu <em>Ihnen</em>?</h2>
      <div class="hx-tabs" role="tablist" aria-label="Holzarten">${WOODS.map((w, i) => `<button role="tab" id="hxt-${i}" aria-selected="${i === 0}" aria-controls="hxp-${i}" tabindex="${i === 0 ? 0 : -1}" style="--wc:${w[1]}"><i></i>${w[0]}</button>`).join('')}</div>
      ${WOODS.map((w, i) => `<div class="hx-panel" role="tabpanel" id="hxp-${i}" aria-labelledby="hxt-${i}"${i ? ' hidden' : ''}><h3>${w[0]}</h3><p>${w[3]}</p>
        <dl class="hx-meter"><div><dt>Härte</dt><dd class="dots" aria-label="${woodMeta[i][0]} von 5">${dots(woodMeta[i][0])}</dd></div><div><dt>Helligkeit</dt><dd class="dots" aria-label="${woodMeta[i][1]} von 5">${dots(woodMeta[i][1])}</dd></div><div><dt>Typisch für</dt><dd>${woodMeta[i][2]}</dd></div></dl></div>`).join('')}
      <p class="hx-wood-n">Muster zeigen wir Ihnen in der Werkstatt, bevor Sie entscheiden.</p>
    </div>
    <div class="hx-wood-v" aria-hidden="true">${WOODS.map((w, i) => pic('wood-' + slugs[i], '', { cls: 'hx-wv' + (i ? '' : ' on'), sizes: '(min-width:1000px) 38vw, 90vw' })).join('')}</div>
  </div>
</section>

<section class="hx-sec hx-svc" aria-labelledby="hx-h-svc">
  <div class="wrap"><div class="hx-svc-h"><p class="eyebrow rv">Was wir bauen</p><h2 class="h2 rv" id="hx-h-svc">Vier Gewerke, <em>eine</em> Werkstatt.</h2></div>
  <ul class="hx-svc-l">${SERVICES.map((s, i) => `<li class="rv"><a href="/leistungen/${s.slug}/"><span class="hx-svc-i">${pic(PH[s.ill], '', { cls: 'ph', sizes: '(min-width:1000px) 25vw, 80vw' })}</span><h3><span class="ic">${ico(SIC[s.slug])}</span>${s.title}</h3><p>${s.short}</p><span class="hx-svc-a">Mehr erfahren<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg></span></a></li>`).join('')}</ul></div>
</section>

<section class="hx-est" id="hx-est" aria-labelledby="hx-h-est">
  <div class="wrap hx-est-in">
    <div><p class="eyebrow rv">Richtwert in 20 Sekunden</p><h2 class="h2 rv" id="hx-h-est">Was kostet <em>mein</em> Vorhaben ungefähr?</h2><p class="lead rv">Wählen Sie Ihr Projekt, die Größe und das Material. Sie sehen sofort eine Spanne zur Orientierung. Das verbindliche Angebot folgt nach dem Aufmaß.</p></div>
    <div class="hx-est-box rv" id="hx-est-box">
      <fieldset><legend>Was soll entstehen?</legend><div class="hx-chips" id="hx-items"></div></fieldset>
      <label class="hx-q" for="hx-qty"><span id="hx-ql">Menge</span><b id="hx-qv">3</b></label><input type="range" id="hx-qty" min="1" max="12" value="3">
      <fieldset><legend>Material</legend><div class="hx-chips" id="hx-mats"></div></fieldset>
      <div class="hx-out" aria-live="polite"><span>Orientierung</span><b id="hx-res">–</b><small>Kein Angebot. Preise hängen von Details, Beschlägen und Oberfläche ab.</small></div>
      <a class="btn btn-l" href="/kontakt/" data-anim="magnetic">Dazu anfragen</a>
    </div>
  </div>
</section>

<section class="hx-sec hx-flow" aria-labelledby="hx-h-flow">
  <div class="wrap"><p class="eyebrow rv">Ablauf</p><h2 class="h2 rv" id="hx-h-flow">Vom Gespräch zur Übergabe.</h2>
  <ol class="hx-steps" id="hx-steps">${STEPS.map((s, i) => `<li><span class="hx-dot">0${i + 1}</span><h3><span class="ic">${ico(STIC[i])}</span>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol>
  <p class="rv"><a class="lnk" href="/ablauf-kosten/">Ablauf und Richtwerte im Detail &rarr;</a></p></div>
</section>

<section class="hx-shop" aria-labelledby="hx-h-shop">
  <div class="wrap hx-shop-in">
    <div class="hx-shop-img clip" data-anim="clip">${pic('werkstatt', 'Hobelbank in der Schreinerwerkstatt mit Hobelspänen', { sizes: '(min-width:1000px) 48vw, 100vw' })}</div>
    <div><p class="eyebrow rv">Die Werkstatt</p><h2 class="h2 rv" id="hx-h-shop">Gebaut in Mering. Nicht bestellt, <em>gefertigt</em>.</h2><p class="lead rv">Zuschnitt, Fuge, Oberfläche: Alles entsteht in der eigenen Werkstatt und wird bei Ihnen vor Ort eingepasst.</p>
    <p class="hx-area-h rv">Wir arbeiten in</p><ul class="hx-area rv">${C.places.map((x) => `<li>${x[0]}</li>`).join('')}</ul></div>
  </div>
</section>

${faqBlock(GFAQ)}
${cta()}
<script src="/js/home.js" defer></script>`;
  return { path: '/', title: 'Schreinerei Mering: Möbel nach Maß & Innenausbau | HolzArt', desc: 'Schreinerei in Mering: Möbel nach Maß, Einbauschränke, Türen, Wandverkleidungen und Treppen. Aufmaß vor Ort, Fertigung in der Werkstatt. Jetzt anfragen.', faq: GFAQ, home: true, body };
}

function service(s) {
  const body = `
<section class="phero"><div class="wrap phero-in"><div>${crumbs([s.nav])}<h1 class="h1 is-split-src" data-split>${s.h1}</h1><p class="lead rv">${s.intro}</p><div class="hero-b rv"><a class="btn" href="/kontakt/?v=${s.slug}" data-anim="magnetic">Dazu anfragen</a><a class="btn btn-ghost" href="/ablauf-kosten/">Richtwert berechnen</a></div></div>
<div class="phero-v">${rings(10)}<div class="arch clip" data-anim="clip">${ill(s.ill, s.title)}</div></div></div></section>
<section class="sec"><div class="wrap"><p class="eyebrow rv">Leistungsumfang</p><h2 class="h2 rv">Was dazugehört</h2><ul class="dl">${s.list.map((l) => `<li class="rv"><h3><span class="ic">${ico('check')}</span>${l[0]}</h3><p>${l[1]}</p></li>`).join('')}</ul></div></section>
<section class="sec sec-tint"><div class="wrap two"><div><p class="eyebrow rv">Material</p><h2 class="h2 rv">Holz und Oberflächen</h2></div><div><p class="lead rv">${s.mats}</p><p class="rv"><a class="lnk" href="/ablauf-kosten/">Zum Richtwert-Rechner &rarr;</a></p></div></div>
<div class="wrap mat-grid"><figure class="mat-fig rv">${pic(MATP[s.slug][0], MATP[s.slug][1], { cls: 'ph', sizes: '(min-width:900px) 40vw, 100vw' })}</figure><figure class="mat-fig rv">${pic('werkstatt', 'Hobelbank in der Schreinerwerkstatt mit Hobelspänen', { cls: 'ph', sizes: '(min-width:900px) 40vw, 100vw' })}</figure></div></section>
<section class="sec"><div class="wrap"><p class="eyebrow rv">Ablauf</p><h2 class="h2 rv">So arbeiten wir</h2>${stepsHtml()}</div></section>
${faqBlock(s.faq)}${cta()}`;
  return { path: `/leistungen/${s.slug}/`, title: `${s.nav} in Mering | HolzArt Schreinerei`, desc: s.meta, crumbs: [[s.nav, `/leistungen/${s.slug}/`]], service: { title: s.title, desc: s.meta }, faq: s.faq, body };
}

function ablauf() {
  const faq = [GFAQ[0], ['Was beeinflusst den Preis am stärksten?', 'Vor allem Größe, Material und Ausstattung wie Auszüge, Beleuchtung oder Sonderbeschläge. Auch schwierige Einbausituationen, etwa Dachschrägen, erhöhen den Aufwand.'], ['Ist der Rechner ein Angebot?', 'Nein. Er gibt eine Orientierung. Verbindlich wird es erst nach dem Aufmaß mit einem schriftlichen Angebot.']];
  const body = `
<section class="phero phero-s"><div class="wrap">${crumbs(['Ablauf & Kosten'])}<h1 class="h1 is-split-src" data-split>Ablauf und <em>Kosten</em> bei Möbeln nach Maß</h1><p class="lead rv">Von der ersten Idee bis zur Montage: So läuft ein Auftrag bei uns, und mit welchen Größenordnungen Sie rechnen können.</p></div></section>
<section class="sec sec-tight"><div class="wrap">${stepsHtml()}</div></section>
<section class="sec sec-tight"><div class="wrap band"><figure class="band-fig rv">${pic('werkstatt', 'Hobelbank in der Schreinerwerkstatt mit Hobelspänen', { cls: 'ph', sizes: '(min-width:1000px) 60vw, 100vw' })}</figure><ul class="band-l rv"><li>${ico('ruler')}<b>Aufmaß vor Ort</b><span>Wir messen bei Ihnen, bevor wir planen.</span></li><li>${ico('doc')}<b>Festes Angebot</b><span>Leistungsumfang und Termin schriftlich.</span></li><li>${ico('tools')}<b>Eigene Montage</b><span>Wir bauen ein und räumen auf.</span></li></ul></div></section>
<section class="sec sec-tint" id="rechner"><div class="wrap two two-calc"><div><p class="eyebrow rv">Richtwert-Rechner</p><h2 class="h2 rv">Was kostet mein Vorhaben ungefähr?</h2><p class="rv">Wählen Sie Art, Menge und Material. Sie erhalten eine Spanne zur Orientierung. Das verbindliche Angebot folgt nach dem Aufmaß.</p></div>
<form id="calc" class="card" novalidate><div class="fld"><label for="c-item">Was möchten Sie bauen lassen?</label><select id="c-item">${C.items.map((i) => `<option value="${i.id}">${i.label}</option>`).join('')}</select></div>
<div class="fld"><label for="c-qty" id="c-qty-l">Menge in Meter Breite</label><input id="c-qty" type="number" inputmode="decimal" min="0.5" step="0.1" placeholder="z. B. 3" aria-describedby="c-err"></div>
<fieldset class="fld"><legend>Material</legend>${C.materials.map((m, i) => `<label class="opt"><input type="radio" name="mat" value="${m.id}"${i === 0 ? ' checked' : ''}><span>${m.label}</span></label>`).join('')}</fieldset>
<p class="err" id="c-err" role="alert" hidden></p><button class="btn" type="submit">Richtwert anzeigen</button>
<div class="out" id="c-out" aria-live="polite" hidden></div></form></div></section>
${faqBlock(faq)}${cta()}`;
  return { path: '/ablauf-kosten/', title: 'Ablauf & Kosten: Möbel nach Maß Mering | HolzArt', desc: 'So läuft ein Auftrag in der Schreinerei ab und mit welchen Kosten Sie rechnen können. Mit Richtwert-Rechner für Schränke, Möbel, Türen und Treppen.', crumbs: [['Ablauf & Kosten', '/ablauf-kosten/']], faq, body };
}

function kontakt() {
  const body = `
<section class="phero phero-s"><div class="wrap">${crumbs(['Kontakt'])}<h1 class="h1 is-split-src" data-split>Ihr Vorhaben, <em>kurz</em> geschildert</h1><p class="lead rv">In drei kurzen Schritten sagen Sie uns, was Sie planen. Wir melden uns zur Terminabstimmung für das Aufmaß.</p></div></section>
<section class="sec sec-tight"><div class="wrap two two-form"><form id="enq" class="card" novalidate>
<ol class="enq-prog" aria-hidden="true"><li class="on"><i>1</i><span>Vorhaben</span></li><li><i>2</i><span>Ort &amp; Zeit</span></li><li><i>3</i><span>Kontakt</span></li></ol>
<div class="enq-step"><h2 class="h3" tabindex="-1">Was möchten Sie umsetzen?</h2><fieldset class="fld tiles"><legend class="sr">Vorhaben</legend>${[['moebel-nach-mass', 'Möbel nach Maß'], ['einbauschraenke', 'Einbauschrank oder Ankleide'], ['innenausbau', 'Türen, Wandverkleidung, Innenausbau'], ['treppen', 'Treppe oder Geländer'], ['unsicher', 'Noch nicht sicher, bitte beraten']].map((o, i) => `<label class="opt tile"><input type="radio" name="vorhaben" value="${o[0]}"${i === 0 ? ' checked' : ''}>${ico(TIC[o[0]])}<span>${o[1]}</span></label>`).join('')}</fieldset><div class="enq-nav"><button class="btn" type="button" data-next>Weiter</button></div></div>
<div class="enq-step" hidden><h2 class="h3" tabindex="-1">Wo und wann?</h2><div class="fld"><label for="plz">Postleitzahl des Objekts *</label><span class="inp">${ico('pin')}<input id="plz" name="plz" inputmode="numeric" maxlength="5" autocomplete="postal-code" placeholder="z. B. 86415"></span><span class="err" data-for="plz" hidden></span></div>
<div class="fld"><label for="start">Gewünschter Zeitraum</label><span class="inp">${ico('calendar')}<select id="start" name="start"><option>So bald wie möglich</option><option>In den nächsten 3 Monaten</option><option>Später im Jahr</option><option>Noch offen</option></select></span></div><div class="enq-nav"><button class="btn btn-ghost" type="button" data-prev>Zurück</button><button class="btn" type="button" data-next>Weiter</button></div></div>
<div class="enq-step" hidden><h2 class="h3" tabindex="-1">Wie erreichen wir Sie?</h2>
<div class="fld"><label for="name">Name *</label><span class="inp">${ico('chat')}<input id="name" name="name" autocomplete="name" placeholder="Vor- und Nachname"></span><span class="err" data-for="name" hidden></span></div>
<div class="fld"><label for="tel">Telefon *</label><span class="inp">${ico('phone')}<input id="tel" name="tel" type="tel" autocomplete="tel" placeholder="Für den Rückruf"></span><span class="err" data-for="tel" hidden></span></div>
<div class="fld"><label for="mail">E-Mail (optional)</label><span class="inp">${ico('mail')}<input id="mail" name="mail" type="email" autocomplete="email" placeholder="name@beispiel.de"></span><span class="err" data-for="mail" hidden></span></div>
<div class="fld"><label for="text">Ihre Nachricht (optional)</label><textarea id="text" name="text" rows="4" placeholder="Was soll gebaut werden? Maße, Raum, Wünsche …"></textarea></div>
<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="fld"><label class="opt chk"><input type="checkbox" name="consent"><span>Ich stimme zu, dass meine Angaben zur Bearbeitung der Anfrage verwendet werden. Mehr in der <a href="/datenschutz/">Datenschutzerklärung</a>. *</span></label><span class="err" data-for="consent" hidden></span></div>
<p class="err" id="enq-err" role="alert" hidden></p><p class="enq-note">${ico('doc')}Ihre Angaben werden nur zur Bearbeitung Ihrer Anfrage verwendet.</p><div class="enq-nav"><button class="btn btn-ghost" type="button" data-prev>Zurück</button><button class="btn" type="submit">Anfrage senden</button></div></div></form>
<aside class="side"><figure class="side-fig">${pic('werkstatt', 'Hobelbank in der Schreinerwerkstatt mit Hobelspänen', { cls: 'ph', sizes: '(min-width:900px) 30vw, 100vw' })}</figure><h2 class="h3">Direkt erreichen</h2><ul class="side-l"><li>${ico('phone')}<a class="big-tel" href="${tel}">Tel. ${C.phoneDisplay}</a></li><li>${ico('mail')}<span>${C.email}</span></li></ul><h2 class="h3">Werkstatt</h2><ul class="side-l"><li>${ico('pin')}<span>${C.name}<br>${C.street}<br>${C.zip} ${C.city}</span></li></ul><h2 class="h3">Einsatzgebiet</h2><ul class="side-l"><li>${ico('home')}<span>${C.places.map((x) => x[0]).join(', ')} und Umgebung.</span></li></ul></aside></div></section>`;
  return { path: '/kontakt/', title: 'Kontakt & Anfrage | HolzArt Schreinerei Mering', desc: 'Anfrage an die Schreinerei in Mering: Vorhaben schildern und Termin zum Aufmaß vereinbaren. Telefon, E-Mail und Werkstattadresse.', crumbs: [['Kontakt', '/kontakt/']], body };
}

const simple = (path, title, h, inner, desc, noindex) => ({ path, title, desc, noindex, crumbs: noindex ? [] : [[h, path]], body: `<section class="phero phero-s"><div class="wrap">${crumbs([h])}<h1 class="h1">${h}</h1></div></section><section class="sec sec-tight"><div class="wrap narrow prose">${inner}</div></section>` });

function legal() {
  const imp = `<h2>Angaben gemäß § 5 DDG</h2><p>${C.name}<br>${C.street}<br>${C.zip} ${C.city}</p><h2>Kontakt</h2><p>Telefon: ${C.phoneDisplay}<br>E-Mail: ${C.email}</p><p>Weitere Pflichtangaben (Vertretungsberechtigte, Registereintrag, Umsatzsteuer-ID, zuständige Kammer) werden mit der Freigabe durch den Betrieb ergänzt.</p><h2>Streitbeilegung</h2><p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>`;
  const dat = `<h2>1. Verantwortlicher</h2><p>${C.name}, ${C.street}, ${C.zip} ${C.city}. Telefon ${C.phoneDisplay}, E-Mail ${C.email}.</p><h2>2. Server-Logfiles</h2><p>Beim Aufruf der Seite verarbeitet der Hosting-Anbieter technisch notwendige Daten (IP-Adresse, Datum, Uhrzeit, aufgerufene Seite, Browser). Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (sicherer und stabiler Betrieb).</p><h2>3. Kontaktformular und Anfragen</h2><p>Wenn Sie uns über das Formular, per Telefon oder E-Mail kontaktieren, verarbeiten wir Ihre Angaben (Name, Telefonnummer, optional E-Mail, Postleitzahl, Nachricht) zur Bearbeitung Ihrer Anfrage. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b bzw. lit. a DSGVO. Die Daten werden gelöscht, sobald sie für den Zweck nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten bestehen.</p><h2>4. Cookies und Tracking</h2><p>Diese Website setzt keine Tracking- oder Marketing-Cookies ein und bindet keine externen Schriftarten oder Dienste ein.</p><h2>5. Ihre Rechte</h2><p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.</p>`;
  return [simple('/impressum/', 'Impressum | HolzArt Schreinerei Mering', 'Impressum', imp, 'Impressum der HolzArt Schreinerei & Innenausbau in Mering: Anbieterkennzeichnung, Kontakt und rechtliche Hinweise.', true), simple('/datenschutz/', 'Datenschutz | HolzArt Schreinerei Mering', 'Datenschutzerklärung', dat, 'Datenschutzerklärung der HolzArt Schreinerei & Innenausbau, Mering.', true)];
}

export function allPages() {
  return [home(), ...SERVICES.map(service), ablauf(), kontakt(),
    { path: '/danke/', title: 'Vielen Dank für Ihre Anfrage | HolzArt', desc: 'Ihre Anfrage ist bei der Schreinerei angekommen.', noindex: true, crumbs: [], body: `<section class="phero phero-s"><div class="wrap narrow"><h1 class="h1">Vielen Dank, <em>Ihre Anfrage</em> ist angekommen.</h1><p class="lead">Wir melden uns bei Ihnen, um einen Termin zum Aufmaß abzustimmen. Wenn es eilt, rufen Sie uns an: <a href="${tel}">${C.phoneDisplay}</a>.</p><p><a class="btn" href="/">Zur Startseite</a></p></div></section>` },
    ...legal(),
    { path: '/404.html', file: '404.html', title: 'Seite nicht gefunden | HolzArt', desc: 'Diese Seite gibt es nicht.', noindex: true, crumbs: [], body: `<section class="phero phero-s"><div class="wrap narrow"><h1 class="h1">Diese Seite <em>fehlt</em>.</h1><p class="lead">Vielleicht hilft ein Blick auf unsere Leistungen oder die Startseite.</p><p><a class="btn" href="/">Zur Startseite</a></p></div></section>` }];
}
