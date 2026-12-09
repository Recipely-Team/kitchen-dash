import { describe, expect, it } from 'vitest';
import { levels } from '../src/levels/levels';
import { Cell, type Level } from '../src/levels/level-model';
import { Feel, TILE } from '../src/config';

const cell = (l: Level, x: number, y: number): number => l.cells[y]?.[x] ?? Cell.Empty;
const isSolid = (l: Level, x: number, y: number): boolean => cell(l, Math.floor(x), Math.floor(y)) !== Cell.Empty;

/** Highest a plain jump climbs, in tiles (rise = v² / 2g), and the widest flat gap it clears. */
const JUMP_TILES = (Feel.jumpVelocity * Feel.jumpVelocity) / (2 * Feel.gravity) / TILE;
const airTime = Feel.jumpVelocity / Feel.gravity + Math.sqrt((2 * (Feel.jumpVelocity ** 2 / (2 * Feel.gravity))) / (Feel.gravity * Feel.fallGravityScale));
const GAP_TILES = (Feel.runSpeed * airTime) / TILE;

/**
 * The shortest possible jump — a phone tap released at once — stepped like the player's update
 * (cut allowed after Feel.minJumpMs, fall gravity heavier). Returns its peak in tiles.
 */
const tapJumpTiles = (): number => {
  const dt = 1 / 60;
  let vy = -Feel.jumpVelocity;
  let y = 0;
  let peak = 0;
  let rising: number = Feel.minJumpMs;
  while (y <= 0) {
    rising = Math.max(0, rising - dt * 1000);
    if (rising === 0 && vy < -260) vy *= Feel.jumpCut;
    vy += Feel.gravity * (vy > 0 ? Feel.fallGravityScale : 1) * dt;
    y += vy * dt;
    peak = Math.min(peak, y);
  }
  return -peak / TILE;
};

describe('jump on a phone', () => {
  it('a quick tap still lands on a three-tile shelf, like holding a key does', () => {
    expect(tapJumpTiles()).toBeGreaterThanOrEqual(3.25);
  });
});

describe.each(levels.map((l) => [l.name, l] as const))('%s', (_name, level) => {
  it('puts every shelf within a quick tap of a step beside or below it (springs and lifts excepted)', () => {
    const tap = tapJumpTiles();
    const standable = (x: number, y: number): boolean => cell(level, x, y) !== Cell.Empty && cell(level, x, y - 1) === Cell.Empty;
    const climbTo = (x: number, y: number): number => {
      let best = Infinity;
      for (let sx = x - 4; sx <= x + 4; sx++) for (let sy = y + 1; sy < level.height; sy++) if (standable(sx, sy)) best = Math.min(best, sy - y);
      return best;
    };
    for (let y = 1; y < level.height; y++) {
      for (let x = 0; x < level.width; x++) {
        if (cell(level, x, y) !== Cell.Shelf || !standable(x, y) || (cell(level, x - 1, y) === Cell.Shelf && standable(x - 1, y))) continue;
        // One shelf = one run of standable shelf cells; reaching any part of it is enough.
        let end = x;
        while (cell(level, end + 1, y) === Cell.Shelf && standable(end + 1, y)) end++;
        const helped = level.entities.some((e) => (e.kind === 'spring' || e.kind === 'mover') && e.x >= x - 8 && e.x <= end + 8);
        if (helped) continue;
        let best = Infinity;
        for (let cx = x; cx <= end; cx++) best = Math.min(best, climbTo(cx, y));
        if (best !== Infinity) expect(best, `shelf at ${x}-${end},${y}`).toBeLessThanOrEqual(tap - 0.25);
      }
    }
  });
  it('has one start, one goal and a full grid', () => {
    expect(level.entities.filter((e) => e.kind === 'start')).toHaveLength(1);
    expect(level.entities.filter((e) => e.kind === 'goal')).toHaveLength(1);
    expect(level.cells).toHaveLength(level.height);
    level.cells.forEach((row) => expect(row).toHaveLength(level.width));
  });

  it('places every ingredient of the recipe exactly once', () => {
    const slots = level.entities.filter((e) => e.kind === 'ingredient').map((e) => (e.kind === 'ingredient' ? e.slot : -1));
    expect(slots.sort()).toEqual(level.ingredients.map((_, i) => i));
  });

  it('never buries a pickup, enemy or prop inside a solid', () => {
    for (const e of level.entities) {
      if (e.kind === 'decor' || e.kind === 'mover') continue;
      expect(isSolid(level, e.x, e.y), `${e.kind} at ${e.x},${e.y}`).toBe(false);
    }
  });

  it('stands start, goal, checkpoints, springs, burners and walkers on something solid', () => {
    for (const e of level.entities) {
      if (!['start', 'goal', 'checkpoint', 'spring', 'burner', 'sprout', 'pea'].includes(e.kind)) continue;
      expect(isSolid(level, e.x, e.y + 1), `${e.kind} at ${e.x},${e.y} has nothing under it`).toBe(true);
    }
  });

  it('keeps every gap without a tray jumpable', () => {
    const groundTop = (x: number): number | null => {
      for (let y = 0; y < level.height; y++) if (isSolid(level, x, y)) return y;
      return null;
    };
    const movers = level.entities.filter((e) => e.kind === 'mover');
    let x = 0;
    while (x < level.width) {
      if (groundTop(x) !== null) {
        x++;
        continue;
      }
      const a = x;
      while (x < level.width && groundTop(x) === null) x++;
      const bridged = movers.some((m) => m.kind === 'mover' && m.x + 1 >= a - 1 && m.x <= x);
      if (!bridged) expect(x - a, `gap at ${a}..${x - 1}`).toBeLessThanOrEqual(Math.floor(GAP_TILES) - 1);
    }
  });

  it('never asks for a climb higher than a jump from the counter below', () => {
    expect(JUMP_TILES).toBeGreaterThan(2.8);
    for (let x = 1; x < level.width; x++) {
      const top = (cx: number): number => {
        for (let y = 0; y < level.height; y++) if (cell(level, cx, y) === Cell.Counter) return y;
        return level.height;
      };
      const a = top(x - 1);
      const b = top(x);
      if (a < level.height && b < level.height) expect(a - b, `wall at column ${x}`).toBeLessThanOrEqual(2);
    }
  });
});
