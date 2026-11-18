import { describe, expect, it } from 'vitest';
import { moverVelocity } from '../src/game/mover-path';

/**
 * Regression: trays shook because their velocity overshot when physics stepped twice per frame.
 * Simulate 60 Hz frames with two 120 Hz physics steps each, as the game does.
 */
describe('moving trays', () => {
  it('follow their path smoothly: one turn per half period, never a back-and-forth', () => {
    const period = 3.2;
    const amp = 2 * 64;
    let x = 1000;
    let t = 0;
    let turns = 0;
    let prev = 0;
    let maxErr = 0;
    for (let frame = 0; frame < 60 * 3.2; frame++) {
      t += 1 / 60;
      const v = moverVelocity(t, period, amp, 1000, x);
      for (let step = 0; step < 2; step++) x += v / 120;
      const dir = Math.sign(v);
      if (prev !== 0 && dir !== 0 && dir !== prev) turns++;
      if (dir !== 0) prev = dir;
      maxErr = Math.max(maxErr, Math.abs(x - (1000 + Math.sin((t * Math.PI * 2) / period) * amp)));
    }
    expect(turns).toBeLessThanOrEqual(2);
    expect(maxErr).toBeLessThan(6);
  });
});
