import { t, tl } from '../i18n';
import { GameKit, HOST_CLOSE_ROOM } from '../systems/game-kit';
import { fit, pointerView, viewSize } from '../systems/view';
import * as Phaser from 'phaser';
import type { Level } from '../levels/level-model';
import type { RunState } from '../game/run-state';
import { MAX_HEARTS } from '../game/run-state';
import { Controls } from '../game/controls';
import { SS } from '../systems/textures';
import { Sfx } from '../systems/sfx';
import { button, card, label } from './ui';

const S = 1 / SS;

/** Hearts, stars, the recipe card, pause, and on touch screens the three big buttons. */
export class HudScene extends Phaser.Scene {
  private level!: Level;
  private hearts: Phaser.GameObjects.Image[] = [];
  private starText!: Phaser.GameObjects.Text;
  private slots: Phaser.GameObjects.Image[] = [];
  private pad!: { left: Phaser.GameObjects.Container; right: Phaser.GameObjects.Container; jump: Phaser.GameObjects.Container };
  private pauseLayer?: Phaser.GameObjects.Container;

  constructor() {
    super('hud');
  }

  init(data: { level: Level }): void {
    this.level = data.level;
    this.hearts = [];
    this.slots = [];
    this.pauseLayer = undefined;
  }

  create(): void {
    const { W } = fit(this);
    this.input.addPointer(3);
    // Inside the Recipely app its close button sits top-left: the hearts card starts after it.
    const L = GameKit.isHosted() ? HOST_CLOSE_ROOM : 0;
    card(this, L + 96, 72, 168, 112, 24).setAlpha(0.88);
    for (let i = 0; i < MAX_HEARTS; i++) this.hearts.push(this.add.image(L + 46 + i * 46, 44, 'heart').setScale(S * 1.15));
    this.add.image(L + 46, 100, 'star').setScale(S * 1.1);
    this.starText = label(this, L + 92, 100, '0', 32).setOrigin(0, 0.5);

    const n = this.level.ingredients.length;
    const name = label(this, 0, 52, tl(this.level.recipe), 26, '#B0703E', '#FFF4E6');
    const cw = 48 + name.width + n * 64;
    card(this, W / 2, 52, cw, 80, 22).setAlpha(0.95);
    name.setOrigin(0, 0.5).setX(W / 2 - cw / 2 + 22).setDepth(1);
    this.level.ingredients.forEach((k, i) => {
      this.slots.push(this.add.image(W / 2 - cw / 2 + 52 + name.width + i * 64, 52, k).setScale(S * 0.95).setTint(0x3a2a22).setAlpha(0.22));
    });

    const pause = button(this, W - 56, 50, 'II', () => this.togglePause(), { w: 72, h: 68, color: 0x8fb8d9, size: 30 });
    pause.setDepth(5);

    const game = this.scene.get('game');
    game.events.on('state', this.draw, this);
    game.events.on('ingredient', this.flyIngredient, this);
    game.events.on('paused', this.showPause, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      game.events.off('state', this.draw, this);
      game.events.off('ingredient', this.flyIngredient, this);
      game.events.off('paused', this.showPause, this);
      Controls.touchLeft = Controls.touchRight = Controls.touchJump = false;
    });

    this.pad = this.buildPad();
    this.pad.left.setVisible(Controls.isTouchDevice);
    this.pad.right.setVisible(Controls.isTouchDevice);
    this.pad.jump.setVisible(Controls.isTouchDevice);
    this.input.on('pointerdown', (ptr: Phaser.Input.Pointer) => {
      Sfx.unlock();
      if (this.pauseLayer === undefined && this.isJumpZone(pointerView(ptr))) Controls.jumpTap = true;
      if (!this.pad.left.visible) {
        Controls.isTouchDevice = true;
        [this.pad.left, this.pad.right, this.pad.jump].forEach((p) => p.setVisible(true));
      }
    });
  }

  private buildPad(): HudScene['pad'] {
    const { W, H } = viewSize(this);
    const disc = (x: number, y: number, r: number, icon: string): Phaser.GameObjects.Container => {
      const g = this.add.graphics();
      g.fillStyle(0x3a2a22, 0.22).fillCircle(0, 4, r);
      g.fillStyle(0xfff4e6, 0.55).fillCircle(0, 0, r);
      g.lineStyle(4, 0xffffff, 0.75).strokeCircle(0, 0, r);
      const glyph = label(this, 0, -2, icon, r * 0.75, '#5A3424', '#FFFFFF');
      return this.add.container(x, y, [g, glyph]).setDepth(10);
    };
    return { left: disc(110, H - 110, 72, '◀'), right: disc(280, H - 110, 72, '▶'), jump: disc(W - 140, H - 120, 92, '▲') };
  }

  /** The right-hand jump area, in logical view units (the pause button corner excluded). */
  private isJumpZone(p: { x: number; y: number }): boolean {
    const { W, H } = viewSize(this);
    return !(p.y < 130 && p.x > W - 120) && p.x > W * 0.55 && p.y > H * 0.3;
  }

  override update(): void {
    if (this.pad === undefined || !this.pad.left.visible || this.pauseLayer !== undefined) return;
    let l = false;
    let r = false;
    let j = false;
    const { W, H } = viewSize(this);
    for (const ptr of this.input.manager.pointers) {
      if (ptr === undefined || !ptr.isDown) continue;
      const p = pointerView(ptr);
      if (p.y < 130 && p.x > W - 120) continue;
      if (p.x < W * 0.42) {
        if (p.y > H * 0.35) {
          if (p.x < 195) l = true;
          else r = true;
        }
      } else if (this.isJumpZone(p)) j = true;
    }
    Controls.touchLeft = l;
    Controls.touchRight = r;
    Controls.touchJump = j;
    this.pad.left.setScale(l ? 0.92 : 1).setAlpha(l ? 1 : 0.85);
    this.pad.right.setScale(r ? 0.92 : 1).setAlpha(r ? 1 : 0.85);
    this.pad.jump.setScale(j ? 0.92 : 1).setAlpha(j ? 1 : 0.85);
  }

  private draw(s: RunState): void {
    this.hearts.forEach((h, i) => {
      const full = i < s.hearts;
      if (h.texture.key === 'heart' && !full) this.tweens.add({ targets: h, scale: { from: S * 1.6, to: S * 1.15 }, duration: 260 });
      h.setTexture(full ? 'heart' : 'heartEmpty');
    });
    if (this.starText.text !== String(s.stars)) {
      this.starText.setText(String(s.stars));
      this.tweens.add({ targets: this.starText, scale: { from: 1.3, to: 1 }, duration: 160 });
    }
  }

  private flyIngredient(slot: number): void {
    const target = this.slots[slot];
    if (target === undefined) return;
    target.clearTint().setAlpha(1);
    this.tweens.add({ targets: target, scale: { from: S * 1.9, to: S * 0.95 }, angle: { from: -20, to: 0 }, duration: 420, ease: 'Back.Out' });
  }

  private togglePause(): void {
    this.scene.get('game').events.emit('noop');
    (this.scene.get('game') as unknown as { pauseGame: (on: boolean) => void }).pauseGame(this.pauseLayer === undefined);
  }

  private showPause(on: boolean): void {
    if (!on) {
      this.pauseLayer?.destroy();
      this.pauseLayer = undefined;
      return;
    }
    const { W, H } = viewSize(this);
    const dim = this.add.rectangle(W / 2, H / 2, W, H, 0x2b1d17, 0.55).setInteractive();
    const c = card(this, W / 2, H / 2, 460, 420);
    const title = label(this, W / 2, H / 2 - 140, t('paused'), 52);
    const resume = button(this, W / 2, H / 2 - 40, t('resume'), () => this.togglePause());
    const restart = button(this, W / 2, H / 2 + 50, t('restart'), () => this.scene.get('game').scene.restart(), { color: 0x8edb6a });
    const menu = button(this, W / 2, H / 2 + 140, t('menu'), () => {
      this.scene.stop('game');
      this.scene.start('title');
    }, { color: 0x8fb8d9 });
    this.pauseLayer = this.add.container(0, 0, [dim, c, title, resume, restart, menu]).setDepth(20);
    Controls.touchLeft = Controls.touchRight = Controls.touchJump = false;
  }
}
