/** How strongly a tray is pulled back onto its path each second (1/s). */
export const MOVER_PULL = 6;

/**
 * A moving tray's velocity along one axis at time `t`: the sine path's own speed (its derivative)
 * plus a gentle pull back onto the path.
 *
 * Dividing the remaining distance by the frame time instead overshot: physics steps at 120 Hz,
 * twice per 60 Hz frame, so the tray passed its target and came back every frame and shook.
 */
export const moverVelocity = (t: number, period: number, amplitude: number, origin: number, current: number): number => {
  const w = (Math.PI * 2) / period;
  const target = origin + Math.sin(t * w) * amplitude;
  return Math.cos(t * w) * w * amplitude + (target - current) * MOVER_PULL;
};
