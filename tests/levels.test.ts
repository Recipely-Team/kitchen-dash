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

describe.each(levels.map((l) => [l.name, l] as const))('%s', (_name, level) => {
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
