// Verified client data + switches. Everything not listed here is NOT known and must not be invented.
export const CONFIG = {
  name: 'HolzArt Schreinerei & Innenausbau',
  short: 'HolzArt',
  street: 'Münchener Str. 18', zip: '86415', city: 'Mering', region: 'Bayern', country: 'DE',
  phoneDisplay: '163 74218539',   // exactly as in the CSV (no prefix supplied)
  phoneTel: '16374218539',        // digits as given, NOT completed with +49 / 0
  email: 'info@holzart-mering.de', // dummy, client must supply the real one
  siteUrl: 'https://www.holzart-mering.de', // dummy domain
  staging: true, basePath: '', formEndpoint: null,
  // Orientation ranges (EUR), dummy values: client must confirm.
  items: [
    { id: 'schrank', label: 'Einbauschrank bis Raumhöhe', unit: 'Meter Breite', low: 950, high: 1650, max: 12 },
    { id: 'moebel', label: 'Sideboard, Regal oder Wandboard', unit: 'Meter Breite', low: 550, high: 1100, max: 8 },
    { id: 'paneele', label: 'Wandverkleidung / Holzpaneele', unit: 'm² Wandfläche', low: 130, high: 280, max: 80 },
    { id: 'tuer', label: 'Innentür mit Zarge', unit: 'Stück', low: 650, high: 1350, max: 20 },
    { id: 'treppe', label: 'Treppe: Stufen und Geländer', unit: 'Stufen', low: 380, high: 760, max: 30 },
  ],
  materials: [
    { id: 'platte', label: 'Beschichtete Platte', f: 1 },
    { id: 'furnier', label: 'Furnier (z. B. Eiche, Nussbaum)', f: 1.3 },
    { id: 'massiv', label: 'Massivholz', f: 1.6 },
  ],
  // Dummy service area. [place, PLZ]
  places: [['Mering', '86415'], ['Kissing', '86438'], ['Merching', '86504'], ['Friedberg', '86316'], ['Augsburg', '86150–86199'], ['Königsbrunn', '86343'], ['Aichach', '86551'], ['Dasing', '86453'], ['Schwabmünchen', '86830']],
};
