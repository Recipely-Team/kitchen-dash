/** World and feel constants. One tile is 64 px; the camera shows 720 px of height. */
export const TILE = 64;
export const VIEW_HEIGHT = 720;
export const VIEW_WIDTH = 1280;

/** Platformer feel, tuned for touch: forgiving jumps, quick turns, a little hang at the top. */
export const Feel = {
  gravity: 2300,
  fallGravityScale: 1.4,
  apexGravityScale: 0.55,
  apexBand: 140,
  runSpeed: 430,
  groundAccel: 3000,
  groundDecel: 3600,
  airAccel: 2100,
  turnBoost: 1.6,
  jumpVelocity: 1060,
  jumpCut: 0.55,
  /**
   * A jump rises at least this long before letting go can cut it, so a quick phone tap clears a
   * three-tile shelf (3.4 tiles) and holding goes higher (3.8): the same game on touch and keys.
   */
  minJumpMs: 300,
  coyoteMs: 100,
  bufferMs: 130,
  maxFall: 1200,
  springVelocity: 1620,
  stompBounce: 700,
  hurtKnockX: 360,
  hurtKnockY: 520,
  invincibleMs: 1300,
} as const;

export const Depth = {
  backdrop: -100,
  decor: -50,
  water: 5,
  tiles: 10,
  props: 20,
  items: 25,
  enemies: 30,
  player: 40,
  fx: 50,
  front: 60,
} as const;

export const Colors = {
  night: 0x2b1d17,
  cream: 0xfff4e6,
  apricot: 0xffa25c,
  peach: 0xffc7a6,
  ink: 0x3a2a22,
  gold: 0xffc93c,
  mint: 0x8fd3b6,
} as const;

export const FONT = '"Baloo 2", "Nunito", "Trebuchet MS", system-ui, sans-serif';
