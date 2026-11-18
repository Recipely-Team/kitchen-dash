import * as Phaser from 'phaser';
import { FONT } from '../config';
import { Sfx } from '../systems/sfx';
import { K } from '../systems/view';

/** Text in the game's rounded style, with a soft outline so it reads on any background. */
export const label = (scene: Phaser.Scene, x: number, y: number, text: string, size: number, color = '#FFF4E6', stroke = '#5A3424'): Phaser.GameObjects.Text =>
  scene.add
    .text(x, y, text, { fontFamily: FONT, fontSize: `${size}px`, fontStyle: '800', color, stroke, strokeThickness: Math.max(3, size / 6), align: 'center', resolution: K })
    .setOrigin(0.5)
    .setShadow(0, Math.max(2, size / 14), 'rgba(58,42,34,0.35)', 0, true, true);

/** A rounded card: soft cream with a warm border and drop shadow. */
export const card = (scene: Phaser.Scene, x: number, y: number, w: number, h: number, r = 26): Phaser.GameObjects.Graphics => {
  const g = scene.add.graphics();
  g.fillStyle(0x3a2a22, 0.25).fillRoundedRect(x - w / 2 + 2, y - h / 2 + 8, w, h, r);
  g.fillStyle(0xfff4e6, 1).fillRoundedRect(x - w / 2, y - h / 2, w, h, r);
  g.lineStyle(4, 0xe8c9a6, 1).strokeRoundedRect(x - w / 2, y - h / 2, w, h, r);
  return g;
};

/** A chunky pill button with a press animation. */
export const button = (scene: Phaser.Scene, x: number, y: number, text: string, onTap: () => void, opts: { w?: number; h?: number; color?: number; size?: number } = {}): Phaser.GameObjects.Container => {
  const w = opts.w ?? 260;
  const h = opts.h ?? 76;
  const color = opts.color ?? 0xff8a4c;
  const g = scene.add.graphics();
  g.fillStyle(0x3a2a22, 0.3).fillRoundedRect(-w / 2, -h / 2 + 7, w, h, h / 2);
  g.fillStyle(Phaser.Display.Color.IntegerToColor(color).darken(18).color, 1).fillRoundedRect(-w / 2, -h / 2 + 4, w, h, h / 2);
  g.fillStyle(color, 1).fillRoundedRect(-w / 2, -h / 2, w, h - 4, h / 2);
  g.fillStyle(0xffffff, 0.28).fillRoundedRect(-w / 2 + 14, -h / 2 + 6, w - 28, h * 0.3, h * 0.15);
  const t = label(scene, 0, -2, text, opts.size ?? 34, '#FFFFFF', '#9C4A1E');
  const c = scene.add.container(x, y, [g, t]).setSize(w, h).setInteractive({ useHandCursor: true });
  c.on('pointerdown', () => {
    Sfx.unlock();
    scene.tweens.add({ targets: c, scale: 0.94, duration: 70, yoyo: true });
  });
  c.on('pointerup', () => {
    Sfx.click();
    onTap();
  });
  return c;
};
