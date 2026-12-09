import { t, tl } from '../i18n';
import * as Phaser from 'phaser';
import { levels } from '../levels/levels';
import { Best } from '../game/run-state';
import { SS } from '../systems/textures';
import { Sfx } from '../systems/sfx';
import { button, card, label } from './ui';
import { fit } from '../systems/view';

const S = 1 / SS;

/** Title: the chef, the game name, and one card per level with its best chef-hat rating. */
export class TitleScene extends Phaser.Scene {
  constructor() {
    super('title');
  }

  create(): void {
    const { W, H } = fit(this);
    this.add.tileSprite(0, 0, W * SS, H * SS, 'wall-morning').setOrigin(0).setScale(S);
    const shade = this.add.graphics();
    shade.fillGradientStyle(0xffffff, 0xffffff, 0x7a4a2a, 0x7a4a2a, 0, 0, 0.22, 0.22).fillRect(0, 0, W, H);
    this.add.image(W * 0.2, 60, 'window-morning').setOrigin(0.5, 0).setScale(S * 1.1).setAlpha(0.95);

    const counter = this.add.graphics();
    counter.fillStyle(0xc77b3e).fillRect(0, H - 150, W, 26);
    counter.fillStyle(0xffe2bc, 0.8).fillRect(0, H - 146, W, 4);
    counter.fillStyle(0xfff6ea).fillRect(0, H - 124, W, 124);
    for (let x = 20; x < W; x += 160) counter.lineStyle(3, 0xead3b6).strokeRoundedRect(x, H - 112, 140, 100, 12);

    const chef = this.add.image(W * 0.24, H - 146, 'chef-hello').setOrigin(0.5, 0.985).setScale(S * 2.2);
    this.tweens.add({ targets: chef, scaleY: S * 2.26, scaleX: S * 2.15, yoyo: true, repeat: -1, duration: 900, ease: 'Sine.InOut' });
    this.time.addEvent({ delay: 2600, loop: true, callback: () => chef.setTexture(chef.texture.key === 'chef-hello' ? 'chef-happy' : 'chef-hello') });

    const titleX = W * 0.64;
    const title = label(this, titleX, 120, 'Kitchen Dash', 92, '#FFFFFF', '#E0663A');
    label(this, titleX, 190, t('kd.tagline'), 28, '#5A3424', '#FFF4E6');
    this.tweens.add({ targets: title, y: 128, yoyo: true, repeat: -1, duration: 1400, ease: 'Sine.InOut' });

    const best = Best.read();
    const step = Math.min(300, (W - W * 0.38) / levels.length);
    const cw = step - 26;
    levels.forEach((l, i) => {
      const x = titleX + (i - (levels.length - 1) / 2) * step;
      const y = 340;
      card(this, x, y, cw, 210);
      label(this, x, y - 70, `${i + 1}`, 40, '#FFFFFF', '#E0663A');
      // Names are shrunk to the card (long words in German, Russian…).
      for (const n of [label(this, x, y - 22, tl(l.name), cw < 250 ? 25 : 30, '#5A3424', '#FFF4E6'), label(this, x, y + 14, tl(l.recipe), 22, '#B0703E', '#FFF4E6')]) n.setScale(Math.min(1, (cw - 24) / n.width));
      l.ingredients.forEach((k, j) => this.add.image(x - 66 + j * 44, y + 52, k).setScale(S * 0.7));
      const hats = best[l.id] ?? 0;
      label(this, x, y + 86, hats > 0 ? '★'.repeat(hats) + '☆'.repeat(3 - hats) : '', 26, '#FFC93C', '#7A4A2A');
      const hit = this.add.rectangle(x, y, cw, 210, 0, 0).setInteractive({ useHandCursor: true });
      hit.on('pointerup', () => this.play(i));
    });
    button(this, titleX, H - 200, t('play'), () => this.play(0), { w: 300, h: 84, size: 40 });
    Sfx.unlock();
  }

  private play(levelIndex: number): void {
    Sfx.click();
    this.cameras.main.fadeOut(220, 43, 29, 23);
    this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => this.scene.start('game', { levelIndex }));
  }
}
