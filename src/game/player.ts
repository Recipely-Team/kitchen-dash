import * as Phaser from 'phaser';
import { Depth, Feel } from '../config';
import type { ChefMoodKey } from '../systems/textures';
import { CHEF_WALK_FRAMES, SS } from '../systems/textures';
import { Sfx } from '../systems/sfx';
import { GameKit } from '../systems/game-kit';

const VIEW_SCALE = 0.86 / SS;
const BODY_W = 38;
const BODY_H = 62;

export interface PlayerInput {
  readonly left: boolean;
  readonly right: boolean;
  readonly jumpHeld: boolean;
  readonly jumpPressed: boolean;
}

/**
 * The chef the player controls.
 *
 * - **Body vs view:** an invisible Arcade body does the physics; the chef image follows it and
 *   carries all the juice (squash, stretch, lean, bob) so the feel never changes the hitbox.
 * - **Forgiveness:** coyote time, jump buffering, variable jump height (release to cut), a
 *   lighter gravity near the apex and a heavier one when falling.
 */
export class Player {
  readonly body: Phaser.Physics.Arcade.Image;
  readonly view: Phaser.GameObjects.Image;
  private readonly dust: Phaser.GameObjects.Particles.ParticleEmitter;
  private coyote = 0;
  /** Milliseconds left in which releasing jump cannot cut the rise (Feel.minJumpMs). */
  private rising = 0;
  private buffer = 0;
  private wasGrounded = true;
  private squash = 1;
  private bob = 0;
  private moodHold = 0;
  private mood: ChefMoodKey = 'idle';
  private invincible = 0;
  private facing = 1;
  frozen = false;
  /** Set by a cutscene (the jump into the pot): the scene animates the view, so update leaves it alone. */
  cinematic = false;
  /**
   * A spring launches only when armed: it disarms on launch and re-arms on the next landing.
   * Falling back onto the spring after its own launch therefore lands instead of bouncing forever;
   * jumping onto it again launches again.
   */
  springArmed = true;
  /** While a spring launch rises, releasing jump does not cut it short. */
  private springBoost = false;

  constructor(private readonly scene: Phaser.Scene, x: number, y: number) {
    this.body = scene.physics.add.image(x, y - BODY_H / 2, 'px').setVisible(false);
    const b = this.body.body as Phaser.Physics.Arcade.Body;
    b.setSize(BODY_W, BODY_H, true);
    // Arcade's max velocity caps both directions; the cap must not clip a spring launch upward.
    // Falling speed is capped in `update` instead.
    b.setMaxVelocityY(Feel.springVelocity + 100);
    b.setGravityY(0);
    this.view = scene.add.image(x, y, 'chef-idle').setOrigin(0.5, 0.985).setScale(VIEW_SCALE).setDepth(Depth.player);
    this.dust = scene.add
      .particles(0, 0, 'puff', {
        lifespan: 380,
        speed: { min: 30, max: 90 },
        angle: { min: 200, max: 340 },
        scale: { start: 0.32, end: 0 },
        alpha: { start: 0.75, end: 0 },
        tint: 0xf3e1c8,
        emitting: false,
      })
      .setDepth(Depth.player - 1);
  }

  get arcade(): Phaser.Physics.Arcade.Body {
    return this.body.body as Phaser.Physics.Arcade.Body;
  }

  get isInvincible(): boolean {
    return this.invincible > 0;
  }

  get feetY(): number {
    return this.arcade.bottom;
  }

  setMood(m: ChefMoodKey, holdMs = 0): void {
    this.mood = m;
    this.moodHold = holdMs;
  }

  /** Bounce up after stomping an enemy; holding jump bounces higher. */
  bounce(held: boolean): void {
    this.arcade.setVelocityY(-(held ? Feel.stompBounce * 1.35 : Feel.stompBounce));
    this.squash = 1.25;
  }

  spring(): void {
    this.arcade.setVelocityY(-Feel.springVelocity);
    this.springArmed = false;
    this.springBoost = true;
    this.coyote = 0;
    this.squash = 1.4;
    this.setMood('surprised', 500);
  }

  hurt(fromX: number): void {
    this.invincible = Feel.invincibleMs;
    const dir = this.body.x < fromX ? -1 : 1;
    this.arcade.setVelocity(dir * Feel.hurtKnockX, -Feel.hurtKnockY);
    this.setMood('sorry', 700);
    Sfx.hurt();
    GameKit.haptic('fail');
    this.scene.cameras.main.shake(160, 0.006);
  }

  respawn(x: number, y: number): void {
    // reset, not setPosition: it also moves the body's previous position, so the physics step
    // does not read the jump back from the sink as a fall through the counter.
    this.arcade.reset(x, y - BODY_H / 2);
    this.invincible = 900;
    this.setMood('hello', 600);
  }

  update(input: PlayerInput, dtMs: number): void {
    if (this.cinematic) return;
    const b = this.arcade;
    const dt = dtMs / 1000;
    const grounded = b.blocked.down || b.touching.down;
    if (b.velocity.y >= 0) this.springBoost = false;
    if (grounded && b.velocity.y >= 0) this.springArmed = true;

    if (!this.frozen) {
      const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
      if (dir !== 0) this.facing = dir;
      const target = dir * Feel.runSpeed;
      const accel = grounded ? (dir === 0 ? Feel.groundDecel : Feel.groundAccel) : Feel.airAccel;
      const turning = dir !== 0 && Math.sign(b.velocity.x) === -dir;
      const step = accel * (turning ? Feel.turnBoost : 1) * dt;
      const vx = b.velocity.x;
      b.setVelocityX(Math.abs(target - vx) <= step ? target : vx + Math.sign(target - vx) * step);

      this.coyote = grounded ? Feel.coyoteMs : Math.max(0, this.coyote - dtMs);
      this.buffer = input.jumpPressed ? Feel.bufferMs : Math.max(0, this.buffer - dtMs);
      if (this.buffer > 0 && this.coyote > 0) {
        b.setVelocityY(-Feel.jumpVelocity);
        this.rising = Feel.minJumpMs;
        this.buffer = 0;
        this.coyote = 0;
        this.squash = 1.3;
        Sfx.jump();
        this.dust.explode(5, this.body.x, b.bottom);
      }
      this.rising = Math.max(0, this.rising - dtMs);
      if (!input.jumpHeld && !this.springBoost && this.rising === 0 && b.velocity.y < -260) b.setVelocityY(b.velocity.y * Feel.jumpCut);
    }

    if (b.velocity.y > Feel.maxFall) b.setVelocityY(Feel.maxFall);
    // Gravity shaping: hang at the apex while jump is held, fall faster than you rise.
    const vy = b.velocity.y;
    const scale = vy > 0 ? Feel.fallGravityScale : Math.abs(vy) < Feel.apexBand && input.jumpHeld ? Feel.apexGravityScale : 1;
    b.setGravityY(Feel.gravity * scale - this.scene.physics.world.gravity.y);

    if (grounded && !this.wasGrounded) {
      this.squash = 0.72;
      this.dust.explode(7, this.body.x, b.bottom);
      Sfx.land();
    }
    this.wasGrounded = grounded;
    this.invincible = Math.max(0, this.invincible - dtMs);
    this.moodHold = Math.max(0, this.moodHold - dtMs);
    this.renderView(grounded, dtMs);
  }

  private renderView(grounded: boolean, dtMs: number): void {
    const b = this.arcade;
    const speed = Math.abs(b.velocity.x) / Feel.runSpeed;
    this.squash += (1 - this.squash) * Math.min(1, dtMs / 90);
    const air = grounded ? 1 : Phaser.Math.Clamp(1 + -b.velocity.y / 6000, 0.9, 1.12);
    const sy = this.squash * air;
    const sx = 1 / Math.sqrt(sy);
    this.bob += dtMs * (0.012 + speed * 0.012);
    const isWalking = grounded && speed > 0.15;
    // The walk frames carry the step bounce, so the extra bob only breathes while standing.
    const bobY = grounded && !isWalking ? Math.sin(this.bob * 0.35) * 1.2 : 0;
    this.view.setPosition(this.body.x, b.bottom + 2 + bobY);
    this.view.setScale(VIEW_SCALE * sx * this.facing, VIEW_SCALE * sy);
    this.view.setRotation(Phaser.Math.Clamp(b.velocity.x / Feel.runSpeed, -1, 1) * (grounded ? 0.08 : 0.14));
    this.view.setAlpha(this.invincible > 0 ? (Math.floor(this.invincible / 80) % 2 === 0 ? 0.35 : 1) : 1);
    if (grounded && speed > 0.6 && Math.random() < 0.12) this.dust.emitParticleAt(this.body.x - this.facing * 12, b.bottom, 1);
    const mood: ChefMoodKey = this.moodHold > 0 ? this.mood : grounded ? 'idle' : b.velocity.y < 0 ? 'happy' : 'surprised';
    // Running on the ground steps through the walk cycle (about 8 steps a second at full speed).
    const key = isWalking && this.moodHold <= 0 ? `chef-walk-${Math.floor(this.bob / (Math.PI / 2)) % CHEF_WALK_FRAMES}` : `chef-${mood}`;
    if (this.view.texture.key !== key) this.view.setTexture(key);
  }
}
