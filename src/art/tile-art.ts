/**
 * Tile art as SVG, one 64×64 cell each. Index = tileset position (see TileIndex).
 * Warm butcher-block counters over cream cabinets, biscuit blocks, wooden shelves.
 */
export const TileIndex = {
  CounterTop: 0,
  CounterTopLeft: 1,
  CounterTopRight: 2,
  CounterTopSingle: 3,
  Cabinet: 4,
  CabinetLeft: 5,
  CabinetRight: 6,
  Drawer: 7,
  Biscuit: 8,
  Shelf: 9,
  ShelfLeft: 10,
  ShelfRight: 11,
  CabinetSingle: 12,
} as const;

const W = 64;
const svg = (body: string, defs = ''): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W}" viewBox="0 0 64 64"><defs>${defs}</defs>${body}</svg>`;

const woodDefs = `
<linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9A866"/><stop offset="1" stop-color="#C77B3E"/></linearGradient>
<linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6EA"/><stop offset="1" stop-color="#F6E3CC"/></linearGradient>
<linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A4A2A" stop-opacity="0.35"/><stop offset="1" stop-color="#7A4A2A" stop-opacity="0"/></linearGradient>`;

/** The butcher-block lip: strips of wood, a bright front edge and a soft shadow on the cabinet. */
const lip = (left: boolean, right: boolean): string => {
  const x0 = left ? 2 : 0;
  const x1 = right ? 62 : 64;
  const r = 7;
  const shape = `M${x0 + (left ? r : 0)} 2 H${x1 - (right ? r : 0)} ${right ? `Q${x1} 2 ${x1} ${2 + r}` : ''} V20 H${x0} V${left ? 2 + r : 2} ${left ? `Q${x0} 2 ${x0 + r} 2` : ''} Z`;
  return `
  <path d="${shape}" fill="url(#wd)" stroke="#9C5B2C" stroke-width="2" stroke-linejoin="round"/>
  <path d="M${x0 + 3} 9 H${x1 - 3}" stroke="#F7C48C" stroke-width="1.6" opacity="0.7"/>
  <path d="M${x0 + 3} 14 H${x1 - 3}" stroke="#B46B34" stroke-width="1.2" opacity="0.45"/>
  <path d="M${x0 + 2} 4.5 H${x1 - 2}" stroke="#FFE2BC" stroke-width="2" opacity="0.8" stroke-linecap="round"/>
  <path d="M22 3 V19 M45 3 V19" stroke="#A9632F" stroke-width="1" opacity="0.35"/>
  <rect x="${x0}" y="20" width="${x1 - x0}" height="8" fill="url(#sd)"/>`;
};

/** The cabinet face under the lip or below another cabinet. */
const cabinet = (left: boolean, right: boolean, top: number, knob: 'door' | 'drawer' | 'none'): string => {
  const x0 = left ? 2 : 0;
  const x1 = right ? 62 : 64;
  const panel = knob === 'drawer'
    ? `<rect x="8" y="${top + 6}" width="48" height="${60 - top - 6}" rx="6" fill="none" stroke="#E7CDAE" stroke-width="2"/><rect x="24" y="${top + 14}" width="16" height="5" rx="2.5" fill="#D9A877"/>`
    : `<rect x="8" y="${top + 5}" width="48" height="${60 - top - 5}" rx="6" fill="#FFF9F1" stroke="#EAD3B6" stroke-width="2"/>${knob === 'door' ? `<circle cx="48" cy="${top + (64 - top) / 2}" r="3.4" fill="#D9A877"/><circle cx="47" cy="${top + (64 - top) / 2 - 1}" r="1.2" fill="#FFE7C9"/>` : ''}`;
  return `
  <rect x="${x0}" y="${top}" width="${x1 - x0}" height="${64 - top}" fill="url(#cb)"/>
  ${left ? `<rect x="2" y="${top}" width="5" height="${64 - top}" fill="#E8CFB0"/><path d="M2 ${top} V64" stroke="#C99A6E" stroke-width="2"/>` : ''}
  ${right ? `<rect x="57" y="${top}" width="5" height="${64 - top}" fill="#E8CFB0"/><path d="M62 ${top} V64" stroke="#C99A6E" stroke-width="2"/>` : ''}
  ${panel}`;
};

const biscuit = (): string => `
  <rect x="3" y="3" width="58" height="58" rx="12" fill="#F2B45C" stroke="#B97425" stroke-width="2.5"/>
  <rect x="7" y="6" width="50" height="50" rx="9" fill="#F8C677"/>
  <path d="M12 11 Q32 6 52 11" stroke="#FFE3AE" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.9"/>
  ${[[20, 22], [32, 22], [44, 22], [20, 34], [32, 34], [44, 34], [20, 46], [32, 46], [44, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#C9822F"/><circle cx="${(x ?? 0) - 0.6}" cy="${(y ?? 0) - 0.8}" r="0.9" fill="#FFE1A8"/>`).join('')}
  <rect x="3" y="44" width="58" height="17" rx="10" fill="#B97425" opacity="0.18"/>`;

const shelf = (left: boolean, right: boolean): string => `
  <rect x="${left ? 2 : 0}" y="4" width="${64 - (left ? 2 : 0) - (right ? 2 : 0)}" height="13" rx="${left || right ? 5 : 0}" fill="url(#wd)" stroke="#9C5B2C" stroke-width="2"/>
  <path d="M${left ? 5 : 0} 7.5 H${right ? 59 : 64}" stroke="#FFE2BC" stroke-width="1.8" opacity="0.8"/>
  <rect x="${left ? 2 : 0}" y="17" width="${64 - (left ? 2 : 0) - (right ? 2 : 0)}" height="6" fill="url(#sd)"/>
  ${left ? '<path d="M10 17 L10 34 L24 17 Z" fill="#B87A45" stroke="#8C5328" stroke-width="2" stroke-linejoin="round"/>' : ''}
  ${right ? '<path d="M54 17 L54 34 L40 17 Z" fill="#B87A45" stroke="#8C5328" stroke-width="2" stroke-linejoin="round"/>' : ''}`;

/** SVG per tile index, in tileset order. */
export const tileSvgs = (): string[] => [
  svg(lip(false, false) + cabinet(false, false, 22, 'drawer'), woodDefs),
  svg(lip(true, false) + cabinet(true, false, 22, 'drawer'), woodDefs),
  svg(lip(false, true) + cabinet(false, true, 22, 'drawer'), woodDefs),
  svg(lip(true, true) + cabinet(true, true, 22, 'drawer'), woodDefs),
  svg(cabinet(false, false, 0, 'door'), woodDefs),
  svg(cabinet(true, false, 0, 'none'), woodDefs),
  svg(cabinet(false, true, 0, 'door'), woodDefs),
  svg(cabinet(false, false, 0, 'none'), woodDefs),
  svg(biscuit()),
  svg(shelf(false, false), woodDefs),
  svg(shelf(true, false), woodDefs),
  svg(shelf(false, true), woodDefs),
  svg(cabinet(true, true, 0, 'door'), woodDefs),
];
