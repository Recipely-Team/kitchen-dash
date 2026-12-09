import * as Phaser from 'phaser';
import { Depth, TILE } from '../config';
import { levels } from '../levels/levels';
import { Cell, type Level } from '../levels/level-model';
import { Player } from '../game/player';
import { buildBackdrop, buildWorld, type World } from '../game/world';
import { Burner, Mover, Pea, Sprout, addCollectible, cellFoot, SPRITE_SCALE } from '../game/entities';
import { Controls } from '../game/controls';
import { MAX_HEARTS, scoreRun, Best, type RunState } from '../game/run-state';
import { Sfx } from '../systems/sfx';
import { GameKit } from '../systems/game-kit';
import { K } from '../systems/view';

interface Pickup {
  readonly img: Phaser.GameObjects.Image;
  readonly slot: number | null;
  taken: boolean;
}

/** One level being played. The HUD scene runs on top and listens to `state` events. */
export class GameScene extends Phaser.Scene {
  private level!: Level;
  private levelIndex = 0;
  private world!: World;
  private player!: Player;
  private wall!: Phaser.GameObjects.TileSprite;
  private sprouts: Sprout[] = [];
  private peas: Pea[] = [];
  private burners: Burner[] = [];
  private movers: Mover[] = [];
  private springs: Phaser.GameObjects.Image[] = [];
  private pickups: Pickup[] = [];
  private checkpoints: { img: Phaser.GameObjects.Image; x: number; y: number; on: boolean }[] = [];
  private goal!: { x: number; y: number; pot: Phaser.GameObjects.Image };
  private respawnAt = { x: 0, y: 0 };
  private run!: RunState;
  private keys!: Record<'left' | 'right' | 'a' | 'd' | 'up' | 'w' | 'space' | 'z' | 'esc', Phaser.Input.Keyboard.Key>;
  private jumpWasHeld = false;
  private isDone = false;
  private paused = false;
  private sparkles!: Phaser.GameObjects.Particles.ParticleEmitter;

  constructor() {
    super('game');
  }

  init(data: { levelIndex?: number }): void {
    this.levelIndex = data.levelIndex ?? 0;
    this.level = levels[this.levelIndex] ?? levels[0]!;
    this.sprouts = [];
    this.peas = [];
    this.burners = [];
    this.movers = [];
    this.springs = [];
    this.pickups = [];
    this.checkpoints = [];
    this.isDone = false;
    this.paused = false;
  }

  create(): void {
    const L = this.level;
    this.physics.world.gravity.y = 2300;
    this.physics.world.setBounds(0, -TILE * 4, L.width * TILE, L.height * TILE + TILE * 8, true, true, true, false);
    this.wall = buildBackdrop(this, L);
    this.world = buildWorld(this, L);

    let start = { x: 2, y: 10 };
    for (const e of L.entities) {
      switch (e.kind) {
        case 'start':
          start = { x: e.x, y: e.y };
          break;
        case 'star':
          this.pickups.push({ img: addCollectible(this, 'star', e.x, e.y, false), slot: null, taken: false });
          break;
        case 'ingredient':
          this.pickups.push({ img: addCollectible(this, L.ingredients[e.slot] ?? 'tomato', e.x, e.y, true), slot: e.slot, taken: false });
          break;
        case 'sprout':
          this.sprouts.push(new Sprout(this, e.x, e.y));
          break;
        case 'pea':
          this.peas.push(new Pea(this, e.x, e.y));
          break;
        case 'burner':
          this.burners.push(new Burner(this, e.x, e.y, e.phase));
          break;
        case 'mover':
          this.movers.push(new Mover(this, e.x, e.y, e.dx, e.dy, e.period));
          break;
        case 'spring': {
          const f = cellFoot(e.x, e.y);
          this.springs.push(this.add.image(f.x, f.y + 2, 'jelly').setOrigin(0.5, 1).setScale(SPRITE_SCALE).setDepth(Depth.props));
          break;
        }
        case 'checkpoint': {
          const f = cellFoot(e.x, e.y);
          this.checkpoints.push({ img: this.add.image(f.x, f.y, 'timerOff').setOrigin(0.5, 1).setScale(SPRITE_SCALE).setDepth(Depth.props), x: f.x, y: f.y, on: false });
          break;
        }
        case 'goal': {
          const f = cellFoot(e.x, e.y);
          const pot = this.add.image(f.x, f.y + 4, 'pot').setOrigin(0.5, 1).setScale(SPRITE_SCALE).setDepth(Depth.props);
          this.goal = { x: f.x, y: f.y, pot };
          this.add
            .particles(f.x, f.y - 120, 'steam', {
              lifespan: 1800,
              speedY: { min: -60, max: -30 },
              speedX: { min: -12, max: 12 },
              scale: { start: 0.25, end: 0.8 },
              alpha: { start: 0.5, end: 0 },
              frequency: 260,
              x: { min: -40, max: 40 },
            })
            .setDepth(Depth.props - 1);
          break;
        }
        default:
          break;
      }
    }

    const f = cellFoot(start.x, start.y);
    this.respawnAt = { x: f.x, y: f.y };
    this.player = new Player(this, f.x, f.y);
    const pb = this.player.body;
    this.physics.add.collider(pb, this.world.solids);
    this.physics.add.collider(pb, this.world.shelves);
    for (const m of this.movers) this.physics.add.collider(pb, m.sprite);
    const foes = [...this.sprouts.map((s) => s.sprite), ...this.peas.map((p) => p.sprite)];
    this.physics.add.collider(foes, this.world.solids);
    this.physics.add.collider(foes, this.world.shelves);
    this.physics.add.overlap(pb, this.world.water, () => this.splash());
    for (const s of this.sprouts) this.physics.add.overlap(pb, s.sprite, () => this.touchFoe(s.sprite, () => s.squash(), s.dead));
    for (const p of this.peas) this.physics.add.overlap(pb, p.sprite, () => this.touchFoe(p.sprite, () => p.squash(), p.dead));
    for (const b of this.burners) this.physics.add.overlap(pb, b.hitZone, () => b.isHot && this.damage(b.hitZone.x));

    this.sparkles = this.add
      .particles(0, 0, 'sparkle', { lifespan: 500, speed: { min: 80, max: 200 }, scale: { start: 0.9, end: 0 }, emitting: false })
      .setDepth(Depth.fx);

    const cam = this.cameras.main;
    // Two rows of headroom above the level, so things on the top rows can scroll clear of the HUD.
    cam.setZoom(K);
    cam.setBounds(0, -2 * TILE, L.width * TILE, (L.height + 2) * TILE);
    cam.startFollow(pb, true, 0.12, 0.1, 0, 20);
    cam.setDeadzone(120, 140);
    cam.setBackgroundColor('#FBE2C8');
    cam.fadeIn(350, 43, 29, 23);

    const kb = this.input.keyboard;
    if (kb !== null) {
      const K = Phaser.Input.Keyboard.KeyCodes;
      this.keys = kb.addKeys({ left: K.LEFT, right: K.RIGHT, a: K.A, d: K.D, up: K.UP, w: K.W, space: K.SPACE, z: K.Z, esc: K.ESC }) as GameScene['keys'];
      kb.addCapture([K.SPACE, K.UP, K.DOWN, K.LEFT, K.RIGHT]);
    }

    this.run = {
      hearts: MAX_HEARTS,
      stars: 0,
      totalStars: this.pickups.filter((p) => p.slot === null).length,
      ingredients: L.ingredients.map(() => false),
      hits: 0,
      startedAt: this.time.now,
    };
    this.scene.launch('hud', { level: L });
    this.scene.bringToTop('hud');
    this.emitState();
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.scene.stop('hud'));
    this.game.events.on('kit-pause', this.pauseGame, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.game.events.off('kit-pause', this.pauseGame, this));
  }

  /** Pause and resume (HUD button, Escape, or the host app going to the background). */
  pauseGame(on: boolean): void {
    if (this.isDone || this.paused === on) return;
    this.paused = on;
    if (on) {
      this.physics.pause();
      this.tweens.pauseAll();
    } else {
      this.physics.resume();
      this.tweens.resumeAll();
    }
    this.events.emit('paused', on);
  }

  isSolidAt = (wx: number, wy: number): boolean => {
    const c = this.level.cells[Math.floor(wy / TILE)]?.[Math.floor(wx / TILE)];
    return c !== undefined && c !== Cell.Empty;
  };

  override update(_time: number, delta: number): void {
    const dt = Math.min(delta, 34);
    if (this.keys !== undefined && Phaser.Input.Keyboard.JustDown(this.keys.esc)) this.pauseGame(!this.paused);
    if (this.paused) return;
    const k = this.keys;
    const left = Controls.touchLeft || (k !== undefined && (k.left.isDown || k.a.isDown));
    const right = Controls.touchRight || (k !== undefined && (k.right.isDown || k.d.isDown));
    const jumpHeld = Controls.touchJump || (k !== undefined && (k.up.isDown || k.w.isDown || k.space.isDown || k.z.isDown));
    const jumpPressed = (jumpHeld && !this.jumpWasHeld) || Controls.jumpTap;
    Controls.jumpTap = false;
    this.jumpWasHeld = jumpHeld;

    this.player.update({ left: this.isDone ? false : left, right: this.isDone ? false : right, jumpHeld, jumpPressed: this.isDone ? false : jumpPressed }, dt);
    for (const s of this.sprouts) s.update(dt, this.isSolidAt);
    for (const p of this.peas) p.update(dt, this.player.body.x);
    for (const b of this.burners) b.update(dt);
    for (const m of this.movers) m.update(dt);

    const cam = this.cameras.main;
    this.wall.setTilePosition(cam.scrollX * 0.3 * 2, cam.scrollY * 0.3 * 2);
    this.children.list.forEach((o) => {
      if (o.name === 'wave') (o as Phaser.GameObjects.TileSprite).tilePositionX += dt * 0.06;
    });

    if (this.isDone) return;
    this.checkPickups();
    this.checkSprings();
    this.checkCheckpoints();
    this.checkGoal();
    if (this.player.feetY > this.level.height * TILE + TILE) this.splash();
  }

  private checkPickups(): void {
    const px = this.player.body.x;
    const py = this.player.body.y;
    for (const p of this.pickups) {
      if (p.taken) continue;
      const home = p.img.getData('home') as { x: number; y: number };
      const r = p.slot === null ? 44 : 52;
      if (Math.abs(home.x - px) < r && Math.abs(home.y - py) < r + 14) {
        p.taken = true;
        this.sparkles.explode(p.slot === null ? 6 : 16, home.x, home.y);
        const glow = p.img.getData('glow') as Phaser.GameObjects.Image | undefined;
        glow?.destroy();
        if (p.slot === null) {
          this.run.stars++;
          Sfx.star();
          this.tweens.add({ targets: p.img, y: home.y - 40, alpha: 0, scale: SPRITE_SCALE * 1.4, duration: 260, onComplete: () => p.img.destroy() });
        } else {
          this.run.ingredients[p.slot] = true;
          Sfx.ingredient();
          GameKit.haptic('success');
          this.player.setMood('happy', 900);
          this.events.emit('ingredient', p.slot, p.img.texture.key);
          this.tweens.add({ targets: p.img, y: home.y - 70, scale: SPRITE_SCALE * 1.8, alpha: 0, duration: 520, ease: 'Back.In', onComplete: () => p.img.destroy() });
        }
        this.emitState();
      }
    }
  }

  private checkSprings(): void {
    const b = this.player.arcade;
    if (b.velocity.y < 0 || !this.player.springArmed) return;
    for (const s of this.springs) {
      if (Math.abs(s.x - b.center.x) < 40 && b.bottom > s.y - 52 && b.bottom < s.y - 6) {
        this.player.spring();
        Sfx.spring();
        GameKit.haptic('light');
        this.tweens.add({ targets: s, scaleY: SPRITE_SCALE * 0.55, scaleX: SPRITE_SCALE * 1.25, duration: 70, yoyo: true, ease: 'Quad.Out' });
      }
    }
  }

  private checkCheckpoints(): void {
    for (const c of this.checkpoints) {
      if (c.on || Math.abs(c.x - this.player.body.x) > 40 || Math.abs(c.y - this.player.feetY) > 80) continue;
      c.on = true;
      c.img.setTexture('timerOn');
      this.tweens.add({ targets: c.img, angle: { from: -12, to: 12 }, duration: 70, yoyo: true, repeat: 5, onComplete: () => c.img.setAngle(0) });
      this.respawnAt = { x: c.x, y: c.y };
      this.sparkles.explode(12, c.x, c.y - 40);
      Sfx.checkpoint();
    }
  }

  private checkGoal(): void {
    const g = this.goal;
    if (Math.abs(g.x - this.player.body.x) > 70 || this.player.feetY < g.y - 150) return;
    this.isDone = true;
    this.player.frozen = true;
    this.player.cinematic = true;
    const seconds = Math.round((this.time.now - this.run.startedAt) / 100) / 10;
    const result = scoreRun(this.levelIndex, this.run, seconds, this.level.parSeconds);
    Best.save(this.level.id, result.hats);
    GameKit.submitScore(this.level.id, result.score, { durationMs: Math.round(seconds * 1000), stars: result.stars, ingredients: result.ingredients.filter(Boolean).length, hits: result.hits });
    GameKit.haptic('success');
    Sfx.win();
    const b = this.player.arcade;
    b.setVelocity(0, 0);
    b.setAllowGravity(false);
    b.enable = false;
    const v = this.player.view;
    v.setTexture('chef-success');
    this.tweens.add({ targets: v, x: g.x, duration: 600, ease: 'Sine.InOut' });
    this.tweens.add({
      targets: v,
      y: g.y - 230,
      duration: 330,
      ease: 'Quad.Out',
      yoyo: false,
      onComplete: () => {
        this.tweens.add({ targets: v, y: g.y - 70, duration: 300, ease: 'Quad.In', onComplete: () => v.setDepth(Depth.props - 1) });
      },
    });
    this.time.delayedCall(700, () => {
      this.tweens.add({ targets: g.pot, scaleY: SPRITE_SCALE * 0.9, scaleX: SPRITE_SCALE * 1.08, yoyo: true, duration: 120 });
      this.add
        .particles(g.x, g.y - 110, 'sparkle', { lifespan: 1200, speed: { min: 200, max: 520 }, angle: { min: 220, max: 320 }, gravityY: 700, scale: { start: 1.4, end: 0 }, tint: [0xffd24a, 0xff8a6b, 0x8edb6a, 0xff9cc6], emitting: false })
        .setDepth(Depth.fx)
        .explode(60);
    });
    this.time.delayedCall(1700, () => {
      this.scene.stop('hud');
      this.scene.launch('complete', { result, level: this.level });
    });
  }

  private touchFoe(sprite: Phaser.Physics.Arcade.Image, squash: () => void, dead: boolean): void {
    if (dead || this.isDone) return;
    const b = this.player.arcade;
    const fb = sprite.body as Phaser.Physics.Arcade.Body;
    if (b.velocity.y > 40 && b.bottom - fb.top < 26) {
      squash();
      this.player.bounce(this.jumpWasHeld);
      this.sparkles.explode(8, sprite.x, fb.top);
      Sfx.stomp();
      GameKit.haptic('light');
      return;
    }
    this.damage(sprite.x);
  }

  private damage(fromX: number): void {
    if (this.player.isInvincible || this.isDone) return;
    this.run.hits++;
    this.run.hearts--;
    this.player.hurt(fromX);
    if (this.run.hearts <= 0) this.time.delayedCall(450, () => this.respawn(true));
    this.emitState();
  }

  private splash(): void {
    if (this.isDone || this.player.isInvincible && this.player.feetY < this.level.height * TILE) return;
    Sfx.splash();
    GameKit.haptic('fail');
    this.run.hits++;
    this.run.hearts--;
    this.add
      .particles(this.player.body.x, 11.6 * TILE, 'bubble', { lifespan: 700, speed: { min: 120, max: 320 }, angle: { min: 230, max: 310 }, gravityY: 800, scale: { start: 1, end: 0.3 }, emitting: false })
      .setDepth(Depth.fx)
      .explode(16);
    this.respawn(this.run.hearts <= 0);
  }

  private respawn(refill: boolean): void {
    if (refill) this.run.hearts = MAX_HEARTS;
    this.cameras.main.flash(220, 255, 244, 230);
    this.player.respawn(this.respawnAt.x, this.respawnAt.y);
    this.emitState();
  }

  private emitState(): void {
    this.events.emit('state', this.run);
  }
}
