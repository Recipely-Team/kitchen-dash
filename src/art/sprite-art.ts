/**
 * Sprite art as SVG strings: collectibles, enemies, props, effects.
 * Every entry is { w, h, svg } in its natural pixel size; the boot scene rasterises it at 2× and
 * displays it at 1×, so it stays crisp on phone screens.
 */
export interface SpriteArt {
  readonly w: number;
  readonly h: number;
  readonly svg: string;
}

const art = (w: number, h: number, body: string, defs = ''): SpriteArt => ({
  w,
  h,
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${defs}</defs>${body}</svg>`,
});

const shine = (cx: number, cy: number, rx: number, ry: number, rot = -25): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})" fill="#fff" opacity="0.75"/>`;

/** A tiny happy face used on friendly items. */
const face = (cx: number, cy: number, s = 1): string => `
  <circle cx="${cx - 6 * s}" cy="${cy}" r="${2.1 * s}" fill="#3A2A22"/><circle cx="${cx + 6 * s}" cy="${cy}" r="${2.1 * s}" fill="#3A2A22"/>
  <path d="M${cx - 3 * s} ${cy + 3.5 * s} Q${cx} ${cy + 6.5 * s} ${cx + 3 * s} ${cy + 3.5 * s}" stroke="#3A2A22" stroke-width="${1.6 * s}" fill="none" stroke-linecap="round"/>
  <ellipse cx="${cx - 10 * s}" cy="${cy + 4 * s}" rx="${3 * s}" ry="${1.8 * s}" fill="#FF7A8A" opacity="0.55"/><ellipse cx="${cx + 10 * s}" cy="${cy + 4 * s}" rx="${3 * s}" ry="${1.8 * s}" fill="#FF7A8A" opacity="0.55"/>`;

export const spriteArt = {
  star: art(
    40,
    40,
    `<path d="M20 2 C22 14 26 18 38 20 C26 22 22 26 20 38 C18 26 14 22 2 20 C14 18 18 14 20 2Z" fill="url(#st)" stroke="#D98A12" stroke-width="2" stroke-linejoin="round"/>
     <path d="M20 9 C21 16 24 19 31 20" stroke="#FFF6C8" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.9"/>`,
    `<radialGradient id="st" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stop-color="#FFF3B0"/><stop offset="0.5" stop-color="#FFD24A"/><stop offset="1" stop-color="#FFAE1F"/></radialGradient>`,
  ),
  tomato: art(
    52,
    52,
    `<ellipse cx="26" cy="30" rx="21" ry="18" fill="url(#tm)" stroke="#A72318" stroke-width="2.2"/>
     ${shine(17, 22, 6, 3.5)}
     <path d="M26 13 L20 8 L24 15 L15 14 L23 18 L26 23 L29 18 L37 14 L28 15 L32 8 Z" fill="#4FAF4A" stroke="#2E7A30" stroke-width="1.5" stroke-linejoin="round"/>
     <path d="M26 13 Q27 7 30 5" stroke="#2E7A30" stroke-width="2.4" fill="none" stroke-linecap="round"/>${face(26, 31, 0.9)}`,
    `<radialGradient id="tm" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stop-color="#FF8A6B"/><stop offset="0.6" stop-color="#F0442F"/><stop offset="1" stop-color="#C92B1D"/></radialGradient>`,
  ),
  cheese: art(
    56,
    48,
    `<path d="M5 40 L5 22 L44 6 L51 18 L51 40 Z" fill="#FFD25A" stroke="#C98B12" stroke-width="2.2" stroke-linejoin="round"/>
     <path d="M5 22 L44 6 L51 18 L12 30 Z" fill="#FFE68E" stroke="#C98B12" stroke-width="2" stroke-linejoin="round"/>
     <path d="M12 30 L51 18" stroke="#C98B12" stroke-width="2"/>
     <circle cx="18" cy="35" r="3.5" fill="#E7A92A"/><circle cx="40" cy="31" r="2.6" fill="#E7A92A"/><circle cx="30" cy="16" r="2.4" fill="#F3C24E"/>${face(29, 33, 0.8)}`,
  ),
  basil: art(
    52,
    52,
    `<path d="M26 47 Q24 36 26 26" stroke="#2E7A30" stroke-width="3" fill="none" stroke-linecap="round"/>
     <path d="M26 30 C8 30 4 14 10 6 C24 8 30 18 26 30Z" fill="url(#bs)" stroke="#2E7A30" stroke-width="2"/>
     <path d="M26 30 C44 30 48 14 42 6 C28 8 22 18 26 30Z" fill="url(#bs)" stroke="#2E7A30" stroke-width="2"/>
     <path d="M25 28 Q16 18 11 9 M27 28 Q36 18 41 9" stroke="#2E7A30" stroke-width="1.4" fill="none" opacity="0.6"/>
     ${shine(14, 14, 4, 2)}${shine(37, 13, 4, 2, 25)}`,
    `<linearGradient id="bs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8EDB6A"/><stop offset="1" stop-color="#3E9B3A"/></linearGradient>`,
  ),
  mushroom: art(
    52,
    52,
    `<rect x="18" y="26" width="16" height="20" rx="7" fill="#FFF1DD" stroke="#C9A27C" stroke-width="2"/>
     <path d="M4 28 C4 10 48 10 48 28 Q26 34 4 28Z" fill="url(#ms)" stroke="#8C5A33" stroke-width="2.2"/>
     <circle cx="16" cy="19" r="3.4" fill="#FFF1DD" opacity="0.9"/><circle cx="31" cy="15" r="2.6" fill="#FFF1DD" opacity="0.9"/><circle cx="39" cy="22" r="2.2" fill="#FFF1DD" opacity="0.9"/>
     ${face(26, 36, 0.6)}`,
    `<radialGradient id="ms" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="#E7A06A"/><stop offset="1" stop-color="#A9643A"/></radialGradient>`,
  ),
  egg: art(
    48,
    52,
    `<ellipse cx="24" cy="29" rx="17" ry="21" fill="url(#eg)" stroke="#C9A27C" stroke-width="2"/>${shine(17, 19, 5, 3)}${face(24, 32, 0.8)}`,
    `<radialGradient id="eg" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F3E1C8"/></radialGradient>`,
  ),
  berry: art(
    52,
    52,
    `<circle cx="18" cy="31" r="12" fill="url(#br)" stroke="#2C2A7A" stroke-width="2"/><circle cx="33" cy="30" r="13" fill="url(#br)" stroke="#2C2A7A" stroke-width="2"/>
     <path d="M30 17 l3 -4 l3 4 l-3 3z" fill="#2C2A7A"/>${shine(28, 23, 4, 2.4)}${shine(13, 25, 3.5, 2)}
     <path d="M26 18 Q24 9 30 5" stroke="#3E9B3A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M27 10 C34 4 42 7 41 12 C35 14 30 13 27 10Z" fill="#6CC24A" stroke="#3E9B3A" stroke-width="1.5"/>`,
    `<radialGradient id="br" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stop-color="#8C8CFF"/><stop offset="1" stop-color="#3A3AA8"/></radialGradient>`,
  ),
  flour: art(
    52,
    56,
    `<path d="M10 16 Q8 50 14 52 L38 52 Q44 50 42 16 Z" fill="#FFF8EE" stroke="#C9A27C" stroke-width="2.2" stroke-linejoin="round"/>
     <path d="M10 16 Q18 8 26 14 Q34 8 42 16" fill="#F3E3CC" stroke="#C9A27C" stroke-width="2" stroke-linejoin="round"/>
     <path d="M17 28 h18 v12 h-18z" fill="#FFC7A6" stroke="#E68A5A" stroke-width="1.5" rx="2"/>
     <path d="M21 34 h10" stroke="#E68A5A" stroke-width="2" stroke-linecap="round"/>${face(26, 46, 0.55)}`,
  ),
  milk: art(
    44,
    58,
    `<path d="M8 22 L14 10 L30 10 L36 22 L36 52 Q36 55 33 55 L11 55 Q8 55 8 52Z" fill="#FFFFFF" stroke="#8FB8D9" stroke-width="2.2" stroke-linejoin="round"/>
     <rect x="14" y="4" width="16" height="7" rx="2" fill="#5BA4E0" stroke="#3D7FB5" stroke-width="1.6"/>
     <path d="M8 30 H36 V44 H8Z" fill="#7FC0F0"/><path d="M14 37 h16" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>${face(22, 49, 0.5)}`,
  ),
  sprout: art(
    56,
    56,
    `<ellipse cx="18" cy="51" rx="7" ry="4" fill="#2E6B2A"/><ellipse cx="38" cy="51" rx="7" ry="4" fill="#2E6B2A"/>
     <circle cx="28" cy="29" r="21" fill="url(#sp)" stroke="#2E6B2A" stroke-width="2.2"/>
     <path d="M10 20 Q28 34 46 20 M8 32 Q28 44 48 32 M28 8 Q20 28 28 50 M28 8 Q36 28 28 50" stroke="#3E8A38" stroke-width="1.6" fill="none" opacity="0.55"/>
     ${shine(19, 18, 6, 3)}
     <path d="M15 24 L24 28 M41 24 L32 28" stroke="#203A1E" stroke-width="3" stroke-linecap="round"/>
     <ellipse cx="21" cy="31" rx="4" ry="4.6" fill="#fff"/><ellipse cx="35" cy="31" rx="4" ry="4.6" fill="#fff"/>
     <circle cx="22.4" cy="32" r="2.4" fill="#203A1E"/><circle cx="33.6" cy="32" r="2.4" fill="#203A1E"/>
     <path d="M22 41 Q28 37 34 41" stroke="#203A1E" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    `<radialGradient id="sp" cx="0.38" cy="0.3" r="0.8"><stop offset="0" stop-color="#B6E57A"/><stop offset="0.6" stop-color="#77C04E"/><stop offset="1" stop-color="#4E9638"/></radialGradient>`,
  ),
  sproutFlat: art(
    56,
    56,
    `<ellipse cx="28" cy="46" rx="25" ry="9" fill="url(#sp)" stroke="#2E6B2A" stroke-width="2.2"/>
     <path d="M18 44 l5 3 m0 -3 l-5 3 M33 44 l5 3 m0 -3 l-5 3" stroke="#203A1E" stroke-width="2" stroke-linecap="round"/>`,
    `<radialGradient id="sp" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="#B6E57A"/><stop offset="1" stop-color="#4E9638"/></radialGradient>`,
  ),
  pea: art(
    48,
    52,
    `<path d="M16 40 Q12 48 8 50 M32 40 Q36 48 40 50" stroke="#2E6B2A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
     <circle cx="24" cy="24" r="18" fill="url(#pe)" stroke="#2E6B2A" stroke-width="2.2"/>${shine(17, 15, 5.5, 3)}
     <path d="M12 17 L20 21 M36 17 L28 21" stroke="#203A1E" stroke-width="2.6" stroke-linecap="round"/>
     <circle cx="18" cy="25" r="3.6" fill="#fff"/><circle cx="30" cy="25" r="3.6" fill="#fff"/><circle cx="18.8" cy="25.6" r="2" fill="#203A1E"/><circle cx="29.2" cy="25.6" r="2" fill="#203A1E"/>
     <ellipse cx="24" cy="33" rx="4" ry="3" fill="#203A1E"/>`,
    `<radialGradient id="pe" cx="0.38" cy="0.3" r="0.8"><stop offset="0" stop-color="#D3F59A"/><stop offset="1" stop-color="#5DAF3E"/></radialGradient>`,
  ),
  jelly: art(
    64,
    48,
    `<path d="M4 44 Q2 14 14 10 Q32 4 50 10 Q62 14 60 44 Z" fill="url(#jl)" stroke="#C2366B" stroke-width="2.4" stroke-linejoin="round"/>
     <path d="M10 16 Q32 10 54 16" stroke="#FFD0E2" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="0.9"/>
     ${shine(16, 22, 5, 3)}<rect x="2" y="40" width="60" height="7" rx="3.5" fill="#E5A3C0"/>${face(32, 28, 0.9)}`,
    `<linearGradient id="jl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9CC6"/><stop offset="1" stop-color="#F0518E"/></linearGradient>`,
  ),
  burner: art(
    64,
    20,
    `<rect x="2" y="6" width="60" height="13" rx="6" fill="#4A403B" stroke="#2A2320" stroke-width="2"/>
     <ellipse cx="32" cy="8" rx="24" ry="5" fill="#2A2320"/><ellipse cx="32" cy="8" rx="15" ry="3" fill="none" stroke="#6E625B" stroke-width="2"/>`,
  ),
  burnerGlow: art(
    64,
    20,
    `<rect x="2" y="6" width="60" height="13" rx="6" fill="#4A403B" stroke="#2A2320" stroke-width="2"/>
     <ellipse cx="32" cy="8" rx="24" ry="5" fill="#7A2A14"/><ellipse cx="32" cy="8" rx="15" ry="3" fill="none" stroke="#FF8A3D" stroke-width="2.4"/>`,
  ),
  flame: art(
    56,
    96,
    `<path d="M28 94 C6 92 4 70 14 56 C16 66 22 66 22 60 C18 44 26 28 30 4 C38 26 52 42 48 66 C46 76 54 74 54 64 C60 80 50 94 28 94Z" fill="url(#fl)"/>
     <path d="M28 92 C16 90 16 76 22 68 C24 74 28 72 28 68 C28 60 32 54 34 46 C40 58 44 68 40 80 C38 88 34 92 28 92Z" fill="#FFE27A"/>
     <path d="M28 90 C24 88 24 82 28 76 C32 82 32 88 28 90Z" fill="#FFFFFF" opacity="0.85"/>`,
    `<linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF5A2A" stop-opacity="0.9"/><stop offset="0.5" stop-color="#FF8A2A"/><stop offset="1" stop-color="#FFB13C"/></linearGradient>`,
  ),
  tray: art(
    128,
    26,
    `<path d="M4 6 H124 Q127 6 125 10 L118 22 Q117 24 114 24 H14 Q11 24 10 22 L3 10 Q1 6 4 6Z" fill="url(#tr)" stroke="#6F7C88" stroke-width="2.2" stroke-linejoin="round"/>
     <path d="M10 10 H118" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>
     <path d="M20 17 H108" stroke="#8A97A3" stroke-width="1.4" opacity="0.6"/>`,
    `<linearGradient id="tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F1F5F8"/><stop offset="1" stop-color="#AEBAC5"/></linearGradient>`,
  ),
  pot: art(
    150,
    132,
    `<ellipse cx="75" cy="126" rx="62" ry="6" fill="#3A2A22" opacity="0.18"/>
     <rect x="2" y="50" width="22" height="14" rx="7" fill="#9C3B28" stroke="#6E2416" stroke-width="2.2"/>
     <rect x="126" y="50" width="22" height="14" rx="7" fill="#9C3B28" stroke="#6E2416" stroke-width="2.2"/>
     <path d="M16 46 H134 L128 112 Q127 124 114 124 H36 Q23 124 22 112 Z" fill="url(#pt)" stroke="#6E2416" stroke-width="3" stroke-linejoin="round"/>
     <rect x="12" y="38" width="126" height="16" rx="8" fill="#D9573B" stroke="#6E2416" stroke-width="3"/>
     <path d="M20 43 H130" stroke="#FFB49A" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
     <path d="M34 62 Q36 100 46 112" stroke="#FFB49A" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.55"/>
     <ellipse cx="75" cy="40" rx="56" ry="6" fill="#FFB86B" opacity="0.6"/>
     <path d="M74 84 c-6 -8 -18 -6 -18 4 c0 10 18 18 18 18 c0 0 18 -8 18 -18 c0 -10 -12 -12 -18 -4z" fill="#FFE1D6" opacity="0.9"/>`,
    `<linearGradient id="pt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E86A4A"/><stop offset="0.4" stop-color="#D9452B"/><stop offset="1" stop-color="#A82E1C"/></linearGradient>`,
  ),
  timerOff: art(
    48,
    60,
    `<rect x="20" y="52" width="8" height="8" rx="2" fill="#8C7B6E"/>
     <circle cx="24" cy="30" r="20" fill="#D8CCC0" stroke="#8C7B6E" stroke-width="2.2"/>
     <path d="M24 10 L20 4 L24 7 L28 4 Z" fill="#A99A8C"/><circle cx="24" cy="30" r="13" fill="#F3ECE4"/>
     <path d="M24 30 V20 M24 30 L31 33" stroke="#8C7B6E" stroke-width="2.6" stroke-linecap="round"/>`,
  ),
  timerOn: art(
    48,
    60,
    `<rect x="20" y="52" width="8" height="8" rx="2" fill="#6E2416"/>
     <circle cx="24" cy="30" r="20" fill="url(#tm2)" stroke="#A72318" stroke-width="2.2"/>
     <path d="M24 10 L18 3 L23 8 L24 2 L25 8 L30 3 Z" fill="#4FAF4A" stroke="#2E7A30" stroke-width="1.2"/>
     <circle cx="24" cy="30" r="13" fill="#FFF6EA"/>${shine(15, 20, 4, 2.4)}
     <path d="M24 30 V19 M24 30 L32 32" stroke="#C92B1D" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="30" r="2" fill="#C92B1D"/>`,
    `<radialGradient id="tm2" cx="0.38" cy="0.32" r="0.75"><stop offset="0" stop-color="#FF8A6B"/><stop offset="1" stop-color="#D9341F"/></radialGradient>`,
  ),
  heart: art(
    36,
    32,
    `<path d="M18 30 C4 20 1 13 3 8 C5 2 13 1 18 8 C23 1 31 2 33 8 C35 13 32 20 18 30Z" fill="#FF5C6E" stroke="#B5263A" stroke-width="2.2" stroke-linejoin="round"/>${shine(10, 9, 4, 2.4)}`,
  ),
  heartEmpty: art(
    36,
    32,
    `<path d="M18 30 C4 20 1 13 3 8 C5 2 13 1 18 8 C23 1 31 2 33 8 C35 13 32 20 18 30Z" fill="#000" fill-opacity="0.25" stroke="#FFF4E6" stroke-opacity="0.5" stroke-width="2.2" stroke-linejoin="round"/>`,
  ),
  bubble: art(24, 24, `<circle cx="12" cy="12" r="10" fill="#E8F7FF" fill-opacity="0.35" stroke="#FFFFFF" stroke-width="1.8" stroke-opacity="0.9"/>${shine(8, 8, 3, 1.6)}`),
  puff: art(32, 32, `<circle cx="16" cy="16" r="14" fill="#FFFFFF"/>`),
  steam: art(40, 40, `<circle cx="20" cy="20" r="18" fill="#FFFFFF"/>`),
  sparkle: art(20, 20, `<path d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0Z" fill="#FFF3B0"/>`),
} as const;

export type SpriteKey = keyof typeof spriteArt;
