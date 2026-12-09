import { t, tl } from '../i18n';
import { fit } from '../systems/view';
import * as Phaser from 'phaser';
import { levels } from '../levels/levels';
import type { Level } from '../levels/level-model';
import type { RunResult } from '../game/run-state';
import { SS } from '../systems/textures';
import { button, card, label } from './ui';

const S = 1 / SS;

/** "Dish cooked!" card over the finished level: ingredients, stars, time, chef-hat rating. */
export class CompleteScene extends Phaser.Scene {
  constructor() {
    super('complete');
  }

  create(data: { result: RunResult; level: Level }): void {
    const { result: r, level } = data;
    const { W, H } = fit(this);
    this.add.rectangle(W / 2, H / 2, W, H, 0x2b1d17, 0.5);
    const panel = this.add.container(0, 0);
    panel.add(card(this, W / 2, H / 2, 640, 560));
    panel.add(this.add.image(W / 2, H / 2 - 210, 'chef-success').setScale(S * 1.05));
    panel.add(label(this, W / 2, H / 2 - 120, t('kd.cooked', { recipe: tl(level.recipe) }), 50, '#FFFFFF', '#E0663A'));

    for (let i = 0; i < 3; i++) {
      const on = i < r.hats;
      const star = this.add.image(W / 2 + (i - 1) * 86, H / 2 - 40, 'star').setScale(0).setTint(on ? 0xffffff : 0x8a7a6e).setAlpha(on ? 1 : 0.35);
      panel.add(star);
      this.tweens.add({ targets: star, scale: S * (i === 1 ? 2.1 : 1.7), delay: 250 + i * 220, duration: 380, ease: 'Back.Out' });
    }

    level.ingredients.forEach((k, i) => {
      const got = r.ingredients[i] === true;
      const img = this.add.image(W / 2 + (i - (level.ingredients.length - 1) / 2) * 76, H / 2 + 50, k).setScale(S * 1.05);
      if (!got) img.setTint(0x3a2a22).setAlpha(0.25);
      panel.add(img);
    });
    const m = Math.floor(r.seconds / 60);
    const s = Math.floor(r.seconds % 60);
    panel.add(label(this, W / 2, H / 2 + 118, `★ ${r.stars}/${r.totalStars}     ⏱ ${m}:${String(s).padStart(2, '0')}     ${t('score', { n: r.score })}`, 28, '#5A3424', '#FFF4E6'));

    const next = levels[r.levelIndex + 1];
    const y = H / 2 + 205;
    panel.add(button(this, W / 2 - 200, y, t('again'), () => this.go('game', { levelIndex: r.levelIndex }), { w: 170, color: 0x8edb6a, size: 30 }));
    panel.add(button(this, W / 2, y, t('menu'), () => this.go('title'), { w: 170, color: 0x8fb8d9, size: 30 }));
    panel.add(next !== undefined ? button(this, W / 2 + 200, y, t('next'), () => this.go('game', { levelIndex: r.levelIndex + 1 }), { w: 170, size: 30 }) : button(this, W / 2 + 200, y, t('done'), () => this.go('title'), { w: 170, size: 30 }));
    panel.setY(60).setAlpha(0);
    this.tweens.add({ targets: panel, y: 0, alpha: 1, duration: 380, ease: 'Back.Out' });
  }

  private go(key: string, data?: object): void {
    this.scene.stop('game');
    this.scene.start(key, data);
  }
}
