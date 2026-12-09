import * as Phaser from 'phaser';

/**
 * Render scale for sharp pictures on phone screens.
 *
 * @remarks
 * - **Why:** every scene is laid out in a 720-px-tall logical space. A phone in landscape has
 *   ~1170 physical pixels of height, so drawing at 720 and letting the browser stretch it looks
 *   soft. The canvas is made `K` times larger and each camera zooms by `K`, so layout code keeps
 *   its logical numbers and the art (rasterised at 2×) shows its detail.
 * - **Cap:** 1.75 — beyond that the fill cost on older phones outweighs what the eye sees.
 */
export const K = ((): number => {
  const short = Math.min(window.innerWidth, window.innerHeight) || 720;
  const dpr = window.devicePixelRatio || 1;
  // Capped at 1.5 (was 1.75): 1.75 drew more rows than a 3× phone screen has — ~27 % more pixels
  // for no visible gain (docs/research/performance.md).
  return Phaser.Math.Clamp(Math.round(((short * dpr) / 720) * 4) / 4, 1, 1.5);
})();

/** The logical size of the view (what layout code calls W × H). */
export const viewSize = (scene: Phaser.Scene): { W: number; H: number } => ({ W: scene.scale.width / K, H: scene.scale.height / K });

/** Zooms a fixed (non-scrolling) scene's camera so logical (0,0)…(W,H) fills the canvas. */
export const fit = (scene: Phaser.Scene): { W: number; H: number } => {
  const v = viewSize(scene);
  scene.cameras.main.setZoom(K).centerOn(v.W / 2, v.H / 2);
  return v;
};

/** Offset for scroll-factor-0 objects in a zoomed camera: the canvas point that shows logical (0,0). */
export const screenOrigin = (scene: Phaser.Scene): { x: number; y: number } => {
  const v = viewSize(scene);
  return { x: (scene.scale.width - v.W) / 2, y: (scene.scale.height - v.H) / 2 };
};

/** A pointer's position in logical view units. */
export const pointerView = (p: Phaser.Input.Pointer): { x: number; y: number } => ({ x: p.x / K, y: p.y / K });
