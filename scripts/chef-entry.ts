// Entry bundled by build-chef.mjs: the app's chef rig, turned into SVG strings.
import { chefScene } from '@presentation/base/widgets/chef/art/scene-geometry';
import { chefGeometry } from '@presentation/base/widgets/chef/model/chef-geometry';
import type { ChefNode } from '@presentation/base/widgets/chef/model/chef-node';
import type { ChefGradient } from '@presentation/base/widgets/chef/model/chef-gradient';
import type { ChefLook } from '@domain/chef/chef-look';
import type { ChefMoodType } from '@presentation/base/widgets/chef/model/chef-mood';
import { defaultChefLook } from '@domain/chef/default-chef-look';
import { chefCatalogue } from '@domain/chef/chef-catalogue';

const PREFIX = 'c';
const ref = (v: string | undefined): string | undefined => (v !== undefined && v.startsWith('@') ? `url(#${PREFIX}${v.slice(1)})` : v);
const kebab = (k: string): string => k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

const attrs = (n: Record<string, unknown>, skip: readonly string[]): string =>
  Object.entries(n)
    .filter(([k, v]) => !skip.includes(k) && v !== undefined && k !== 'kind' && k !== 'motion' && k !== 'children')
    .map(([k, v]) => {
      const name = k === 'clipPath' ? 'clip-path' : kebab(k);
      const val = k === 'fill' || k === 'stroke' || k === 'clipPath' ? ref(String(v)) : String(v);
      return `${name}="${val}"`;
    })
    .join(' ');

const node = (n: ChefNode): string => {
  const a = attrs(n as unknown as Record<string, unknown>, []);
  switch (n.kind) {
    case 'group':
      return `<g ${a}>${n.children.map(node).join('')}</g>`;
    default:
      return `<${n.kind} ${a}/>`;
  }
};

const defs = (gs: readonly ChefGradient[]): string => {
  const dir = chefGeometry.gradientDirection as Record<string, readonly number[]>;
  const mid = chefGeometry.gradientMid;
  return `<defs>${gs
    .map((g) => {
      const id = `${PREFIX}${g.key}`;
      if (g.kind === 'clip') return `<clipPath id="${id}"><path d="${g.d}"/></clipPath>`;
      const stops = g.stops.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${op ?? 1}"/>`).join('');
      if (g.kind === 'radial') return `<radialGradient id="${id}" cx="${g.cx ?? mid}" cy="${g.cy ?? mid}" r="${g.r ?? mid}">${stops}</radialGradient>`;
      const [x1, y1, x2, y2] = dir[g.direction ?? 'down'] ?? [0, 0, 0, 1];
      return `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops}</linearGradient>`;
    })
    .join('')}</defs>`;
};

/** The chef in one look and mood as a standalone SVG document (full-body frame). */
export const chefSvg = (look: ChefLook, mood: ChefMoodType, withAura = false): string => {
  const scene = chefScene(withAura ? look : { ...look, aura: look.aura }, mood);
  const root = withAura ? scene.root : stripAura(scene.root);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${chefGeometry.viewBox.full}">${defs(scene.gradients)}${node(root)}</svg>`;
};

/** Games draw their own glow; the aura disc and floor shadow are removed. */
const stripAura = (n: ChefNode): ChefNode =>
  n.kind === 'group' ? { ...n, children: n.children.filter((c) => !(c.kind === 'group' && c.motion === 'aura') && !(c.kind === 'ellipse' && c.cy === 236)).map(stripAura) } : n;

export const chefViewBox = chefGeometry.viewBox.full;
export { defaultChefLook, chefCatalogue };

/**
 * One frame of the walk cycle (0–3) for side-scrolling games: the left foot lifts (0), both plant (1),
 * the right foot lifts (2), both plant (3). The body bobs and leans with the step and the arms swing
 * against the feet. Built from the idle pose, so every outfit walks.
 */
export const chefWalkSvg = (look: ChefLook, step: number): string => {
  const s = ((Math.floor(step) % 4) + 4) % 4;
  const lift = { L: [11, 0, 0, 0][s] ?? 0, R: [0, 0, 11, 0][s] ?? 0 };
  const bob = [-7, 2, -7, 2][s] ?? 0;
  const tilt = [5, 0, -5, 0][s] ?? 0;
  const swing = [28, 0, -28, 0][s] ?? 0;
  const isFoot = (c: ChefNode): boolean => {
    const e = c as { kind: string; cy?: number; fill?: string };
    return e.kind === 'ellipse' && (e.cy ?? 0) >= 228 && (e.fill === '@sh' || e.cy === 229);
  };
  // The feet are lifted out of the body and drawn in front of the whole outfit, so a raised foot shows.
  const feet: ChefNode[] = [];
  const pull = (n: ChefNode): ChefNode => {
    if (n.kind !== 'group') return n;
    const kept: ChefNode[] = [];
    for (const c of n.children) {
      if (isFoot(c)) feet.push(c);
      else kept.push(pull(c));
    }
    return { ...n, children: kept } as ChefNode;
  };
  const stepFoot = (c: ChefNode): ChefNode => {
    const e = c as { cx?: number; cy?: number };
    const up = (e.cx ?? 120) < 120 ? lift.L : lift.R;
    // The body group bobs; a planted foot is held on the floor by undoing the bob.
    return { ...c, cy: (e.cy ?? 0) - up - bob } as ChefNode;
  };
  const walk = (n: ChefNode): ChefNode => {
    if (n.kind !== 'group') return n;
    const motion = (n as { motion?: string }).motion;
    if (motion === 'sway') {
      const body = pull(n) as ChefNode & { children: ChefNode[] };
      return { ...body, children: [...body.children.map(walk), ...feet.map(stepFoot)], transform: `translate(0 ${bob}) rotate(${tilt} 120 230)` } as ChefNode;
    }
    const children = n.children.map(walk);
    if (motion === 'armL' || motion === 'armR') return { ...n, children, transform: `rotate(${swing})` } as ChefNode;
    return { ...n, children } as ChefNode;
  };
  const scene = chefScene(look, 'idle');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${chefGeometry.viewBox.full}">${defs(scene.gradients)}${node(walk(stripAura(scene.root)))}</svg>`;
};
