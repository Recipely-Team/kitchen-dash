/** The control state for this frame; touch (HUD) and keyboard (game scene) both write it. */
export const Controls = {
  touchLeft: false,
  touchRight: false,
  touchJump: false,
  /** A jump tap seen by a pointerdown event; latched so a tap shorter than a frame still jumps. */
  jumpTap: false,
  isTouchDevice: typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0),
};
