import type { SpriteArt } from './sprite-art';

const art = (w: number, h: number, body: string, defs = ''): SpriteArt => ({
  w,
  h,
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${defs}</defs>${body}</svg>`,
});

/** One theme's backdrop palette; levels pick a theme. */
export interface Theme {
  readonly wallTop: string;
  readonly wallBottom: string;
  readonly tile: string;
  readonly grout: string;
  readonly sky: [string, string];
  readonly accent: string;
}

export const themes: Readonly<Record<'morning' | 'sunset' | 'night', Theme>> = {
  morning: { wallTop: '#FFF3E3', wallBottom: '#FBE2C8', tile: '#FFF8EF', grout: '#F1D9BE', sky: ['#9ED8FF', '#E4F5FF'], accent: '#8FD3B6' },
  sunset: { wallTop: '#FFE7DC', wallBottom: '#F7CDBE', tile: '#FFF1EA', grout: '#EBC3B2', sky: ['#FF9E7A', '#FFD9A8'], accent: '#F7A8B8' },
  night: { wallTop: '#EDE7FA', wallBottom: '#D9CFF0', tile: '#F4F0FC', grout: '#CFC4E8', sky: ['#2B2F5C', '#6A6FB0'], accent: '#7E86C9' },
};

/** Subway-tile wall that repeats; 256 × 256. */
export const wallArt = (t: Theme): SpriteArt => {
  const rows: string[] = [];
  for (let r = 0; r < 8; r++) {
    const off = r % 2 === 0 ? 0 : -32;
    for (let c = -1; c < 5; c++) {
      const x = c * 64 + off;
      rows.push(`<rect x="${x + 2}" y="${r * 32 + 2}" width="60" height="28" rx="6" fill="${t.tile}"/><rect x="${x + 6}" y="${r * 32 + 5}" width="30" height="4" rx="2" fill="#fff" opacity="0.7"/>`);
    }
  }
  return art(256, 256, `<rect width="256" height="256" fill="${t.grout}"/>${rows.join('')}`);
};

export const windowArt = (t: Theme): SpriteArt =>
  art(
    260,
    220,
    `<rect x="6" y="6" width="248" height="200" rx="20" fill="#E4C7A3" stroke="#B98B5E" stroke-width="4"/>
     <rect x="20" y="20" width="220" height="172" rx="12" fill="url(#sk)"/>
     <g fill="#fff" opacity="0.95"><ellipse cx="80" cy="70" rx="34" ry="14"/><ellipse cx="104" cy="60" rx="24" ry="16"/><ellipse cx="180" cy="110" rx="30" ry="11"/><ellipse cx="198" cy="102" rx="18" ry="12"/></g>
     <circle cx="196" cy="54" r="18" fill="#FFF3B0" opacity="0.9"/>
     <path d="M20 160 Q70 130 120 156 Q170 128 240 152 V192 H20Z" fill="${t.accent}" opacity="0.65"/>
     <path d="M130 20 V192 M20 106 H240" stroke="#E4C7A3" stroke-width="10"/>
     <rect x="0" y="196" width="260" height="22" rx="8" fill="#D9AF84" stroke="#B98B5E" stroke-width="3"/>
     <g transform="translate(30 168)"><rect x="0" y="12" width="30" height="20" rx="5" fill="#E8836B"/><path d="M15 12 C5 0 8 -12 15 -14 C22 -12 25 0 15 12Z" fill="#6CC24A"/><path d="M15 12 C2 6 -2 -4 4 -8 C12 -4 14 4 15 12Z" fill="#4FAF4A"/></g>
     <g transform="translate(200 172)"><rect x="0" y="8" width="26" height="18" rx="5" fill="#8FB8D9"/><circle cx="13" cy="2" r="9" fill="#FF8A9A"/><circle cx="6" cy="6" r="6" fill="#FFB0BC"/><circle cx="20" cy="6" r="6" fill="#FFB0BC"/></g>`,
    `<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.sky[0]}"/><stop offset="1" stop-color="${t.sky[1]}"/></linearGradient>`,
  );

export const utensilsArt = (): SpriteArt =>
  art(
    300,
    170,
    `<rect x="10" y="8" width="280" height="10" rx="5" fill="#B98B5E"/>
     <g stroke="#8C6A4A" stroke-width="2"><path d="M50 18 V40"/><path d="M120 18 V36"/><path d="M190 18 V44"/><path d="M250 18 V34"/></g>
     <g transform="translate(50 40)"><circle cx="0" cy="40" r="34" fill="#E0874E" stroke="#9C5B2C" stroke-width="3"/><circle cx="0" cy="40" r="26" fill="#F0A36B"/><path d="M-12 30 Q0 20 14 28" stroke="#FFD2AE" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="-4" y="-2" width="8" height="10" rx="3" fill="#9C5B2C"/></g>
     <g transform="translate(120 36)"><path d="M0 0 V70" stroke="#C9CFD6" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="86" rx="13" ry="18" fill="#DDE3E9" stroke="#9AA6B2" stroke-width="2.4"/></g>
     <g transform="translate(190 44)"><path d="M0 0 V54" stroke="#C9CFD6" stroke-width="5" stroke-linecap="round"/><path d="M-12 54 Q0 110 12 54" fill="none" stroke="#9AA6B2" stroke-width="3"/><path d="M-7 56 Q0 98 7 56 M0 56 V96" fill="none" stroke="#9AA6B2" stroke-width="2"/></g>
     <g transform="translate(250 34)"><path d="M0 0 V40" stroke="#B98B5E" stroke-width="6" stroke-linecap="round"/><rect x="-14" y="40" width="28" height="46" rx="10" fill="#D8A06A" stroke="#9C6B3E" stroke-width="2.4"/><path d="M-6 50 V78 M6 50 V78" stroke="#9C6B3E" stroke-width="2"/></g>`,
  );

export const jarsArt = (): SpriteArt =>
  art(
    320,
    150,
    `<rect x="6" y="122" width="308" height="14" rx="5" fill="#C98E58" stroke="#9C5B2C" stroke-width="3"/>
     <path d="M30 136 L30 150 M290 136 L290 150" stroke="#9C5B2C" stroke-width="6"/>
     ${[
       [40, '#FFD25A', 70],
       [100, '#F0442F', 54],
       [158, '#8EDB6A', 84],
       [222, '#E7A06A', 62],
       [276, '#FF9CC6', 48],
     ]
       .map(([x, c, h]) => {
         const hh = Number(h);
         const xx = Number(x);
         return `<rect x="${xx - 22}" y="${122 - hh}" width="44" height="${hh}" rx="10" fill="#EAF6FF" fill-opacity="0.75" stroke="#A9C4D6" stroke-width="2.4"/>
           <rect x="${xx - 18}" y="${122 - hh * 0.62}" width="36" height="${hh * 0.62 - 4}" rx="7" fill="${c}"/>
           <rect x="${xx - 24}" y="${116 - hh}" width="48" height="10" rx="4" fill="#B98B5E"/>
           <rect x="${xx - 14}" y="${122 - hh * 0.45}" width="28" height="14" rx="3" fill="#FFF6EA" opacity="0.9"/>
           <rect x="${xx - 16}" y="${126 - hh}" width="6" height="${hh * 0.5}" rx="3" fill="#fff" opacity="0.6"/>`;
       })
       .join('')}`,
  );

export const waterTopArt = (): SpriteArt =>
  art(
    128,
    40,
    `<path d="M0 12 Q16 4 32 12 T64 12 T96 12 T128 12 V40 H0Z" fill="url(#wt)"/>
     <path d="M0 12 Q16 4 32 12 T64 12 T96 12 T128 12" stroke="#FFFFFF" stroke-width="3" fill="none" opacity="0.85"/>
     <circle cx="22" cy="24" r="4" fill="#fff" opacity="0.5"/><circle cx="84" cy="28" r="3" fill="#fff" opacity="0.45"/>`,
    `<linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ED6F5"/><stop offset="1" stop-color="#5BB3E0"/></linearGradient>`,
  );

export const waterFillArt = (): SpriteArt => art(64, 64, `<rect width="64" height="64" fill="#4FA5D6"/><circle cx="20" cy="30" r="3" fill="#fff" opacity="0.18"/><circle cx="48" cy="12" r="2" fill="#fff" opacity="0.18"/>`);
