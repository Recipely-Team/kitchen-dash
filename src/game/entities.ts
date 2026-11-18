import * as Phaser from 'phaser';
import { Depth, TILE } from '../config';
import { SS } from '../systems/textures';

const S = 1 / SS;
/** World x/y of the middle-bottom of a tile cell (x = column, y = the row an object stands in). */
export const cellFoot = (x: number, y: number): { x: number; y: number } => ({ x: x * TILE + TILE / 2, y: (y + 1) * TILE });

/** A walking sprout: turns at walls and at ledges, squashes flat when stomped. */
export class Sprout {
  readonly sprite: Phaser.Physics.Arcade.Image;
  dead = false;
  private dir = -1;
  private t = Math.random() * 10;

  constructor(private readonly scene: Phaser.Scene, x: number, y: number) {
    const f = cellFoot(x, y);
    this.sprite = scene.physics.add.image(f.x, f.y - 28, 'sprout').setScale(S).setDepth(Depth.enemies);
    const b = this.sprite.body as Phaser.Physics.Arcade.Body;
    b.setSize(36 * SS, 40 * SS).setOffset(10 * SS, 14 * SS);
  }

  update(dtMs: number, isSolidAt: (wx: number, wy: number) => boolean): void {
    if (this.dead) return;
    const b = this.sprite.body as Phaser.Physics.Arcade.Body;
    const grounded = b.blocked.down;
    if (b.blocked.left) this.dir = 1;
    else if (b.blocked.right) this.dir = -1;
    else if (grounded && !isSolidAt(b.center.x + this.dir * 24, b.bottom + 8)) this.dir *= -1;
    b.setVelocityX(this.dir * 75);
    this.t += dtMs / 1000;
    this.sprite.setFlipX(this.dir > 0);
    this.sprite.setScale(S * (1 + Math.sin(this.t * 9) * 0.04), S * (1 - Math.sin(this.t * 9) * 0.05));
  }

  squash(): void {
    this.dead = true;
    const b = this.sprite.body as Phaser.Physics.Arcade.Body;
    b.enable = false;
    this.sprite.setTexture('sproutFlat').setScale(S);
    this.scene.tweens.add({ targets: this.sprite, alpha: 0, delay: 500, duration: 300, onComplete: () => this.sprite.destroy() });
  }
}

/** A hopping pea: waits, crouches, then hops toward the chef. */
export class Pea {
  readonly sprite: Phaser.Physics.Arcade.Image;
  dead = false;
  private wait = 800 + Math.random() * 800;

  constructor(private readonly scene: Phaser.Scene, x: number, y: number) {
    const f = cellFoot(x, y);
    this.sprite = scene.physics.add.image(f.x, f.y - 26, 'pea').setScale(S).setDepth(Depth.enemies);
    const b = this.sprite.body as Phaser.Physics.Arcade.Body;
    b.setSize(32 * SS, 40 * SS).setOffset(8 * SS, 6 * SS);
  }

  update(dtMs: number, chefX: number): void {
    if (this.dead) return;
    const b = this.sprite.body as Phaser.Physics.Arcade.Body;
    if (b.blocked.down) {
      b.setVelocityX(b.velocity.x * 0.8);
      this.wait -= dtMs;
      const crouch = this.wait < 250 ? 0.8 : 1;
      this.sprite.setScale(S / Math.sqrt(crouch), S * crouch);
      if (this.wait <= 0) {
        const near = Math.abs(chefX - this.sprite.x) < 520;
        b.setVelocity(near ? Math.sign(chefX - this.sprite.x) * 150 : 0, -760);
        this.wait = 1300 + Math.random() * 500;
      }
    } else {
      this.sprite.setScale(S * 0.93, S * 1.08);
    }
  }

  squash(): void {
    this.dead = true;
    (this.sprite.body as Phaser.Physics.Arcade.Body).enable = false;
    this.scene.tweens.add({ targets: this.sprite, scaleY: S * 0.25, scaleX: S * 1.5, alpha: 0, duration: 350, onComplete: () => this.sprite.destroy() });
  }
}

/** A stove burner on a cycle: off, glowing (warning), then a tall flame that hurts. */
export class Burner {
  readonly flame: Phaser.GameObjects.Image;
  readonly hitZone: Phaser.GameObjects.Zone;
  private readonly plate: Phaser.GameObjects.Image;
  private t: number;
  isHot = false;
  static readonly OFF = 1.5;
  static readonly WARN = 0.55;
  static readonly ON = 1.25;

  constructor(scene: Phaser.Scene, x: number, y: number, phase: number) {
    const f = cellFoot(x, y);
    this.plate = scene.add.image(f.x, f.y, 'burner').setOrigin(0.5, 1).setScale(S).setDepth(Depth.props);
    this.flame = scene.add.image(f.x, f.y - 8, 'flame').setOrigin(0.5, 1).setScale(S).setDepth(Depth.props + 1).setAlpha(0);
    this.hitZone = scene.add.zone(f.x, f.y - 50, 34, 86);
    scene.physics.add.existing(this.hitZone, true);
    this.t = phase * (Burner.OFF + Burner.WARN + Burner.ON);
  }

  update(dtMs: number): void {
    const cycle = Burner.OFF + Burner.WARN + Burner.ON;
    this.t = (this.t + dtMs / 1000) % cycle;
    const warn = this.t >= Burner.OFF && this.t < Burner.OFF + Burner.WARN;
    const on = this.t >= Burner.OFF + Burner.WARN;
    this.plate.setTexture(warn || on ? 'burnerGlow' : 'burner');
    this.isHot = on;
    const p = on ? Math.min(1, (this.t - Burner.OFF - Burner.WARN) / 0.12) : warn ? 0.18 : 0;
    const flick = 1 + Math.sin(this.t * 40) * 0.05;
    this.flame.setAlpha(on ? 1 : warn ? 0.5 : 0).setScale(S * flick, S * (on ? p * flick : 0.25));
  }
}

/** A serving tray that slides or rises along a sine path; the chef rides it. */
export class Mover {
  readonly sprite: Phaser.Physics.Arcade.Image;
  private t = 0;
  private readonly ox: number;
  private readonly oy: number;

  constructor(scene: Phaser.Scene, x: number, y: number, private readonly dx: number, private readonly dy: number, private readonly period: number) {
    this.ox = x * TILE + TILE;
    this.oy = y * TILE + 13;
    this.sprite = scene.physics.add.image(this.ox, this.oy, 'tray').setScale(S).setDepth(Depth.props).setImmovable(true);
    const b = this.sprite.body as Phaser.Physics.Arcade.Body;
    b.setAllowGravity(false);
    b.setSize(124 * SS, 16 * SS).setOffset(2 * SS, 4 * SS);
    b.checkCollision.down = false;
    b.checkCollision.left = false;
    b.checkCollision.right = false;
  }

  update(dtMs: number): void {
    this.t += dtMs / 1000;
    const w = (Math.PI * 2) / this.period;
    const b = this.sprite.body as Phaser.Physics.Arcade.Body;
    const tx = this.ox + Math.sin(this.t * w) * this.dx * TILE;
    const ty = this.oy + Math.sin(this.t * w) * this.dy * TILE;
    const dt = Math.max(0.001, dtMs / 1000);
    b.setVelocity((tx - this.sprite.x) / dt, (ty - this.sprite.y) / dt);
  }
}

/** A floating collectible with a gentle bob and a shine; picked up by a distance check in the scene. */
export const addCollectible = (scene: Phaser.Scene, key: string, x: number, y: number, isIngredient: boolean): Phaser.GameObjects.Image => {
  const f = cellFoot(x, y);
  const img = scene.add.image(f.x, f.y - TILE / 2, key).setScale(S).setDepth(Depth.items);
  img.setData('home', { x: f.x, y: f.y - TILE / 2 });
  if (isIngredient) {
    const glow = scene.add.image(f.x, f.y - TILE / 2, 'steam').setScale(S * 1.9).setTint(0xfff3b0).setAlpha(0.5).setDepth(Depth.items - 1);
    scene.tweens.add({ targets: glow, alpha: 0.2, scale: S * 2.3, yoyo: true, repeat: -1, duration: 900 });
    img.setData('glow', glow);
  }
  scene.tweens.add({ targets: img, y: img.y - (isIngredient ? 8 : 5), yoyo: true, repeat: -1, duration: isIngredient ? 1100 : 800 + (x % 5) * 60, ease: 'Sine.InOut' });
  return img;
};

export { S as SPRITE_SCALE };
