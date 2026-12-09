import { setLocale, t } from '../i18n';
import * as Phaser from 'phaser';
import { buildChefTextures, buildTextures } from '../systems/textures';
import { GameKit } from '../systems/game-kit';
import { Sfx } from '../systems/sfx';
import { label } from './ui';
import { fit } from '../systems/view';

/** Rasterises every SVG once, wires Game Kit, then opens the title screen. */
export class BootScene extends Phaser.Scene {
  constructor() {
    super('boot');
  }

  create(): void {
    const g = this.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(0xffffff).fillRect(0, 0, 2, 2);
    g.generateTexture('px', 2, 2);
    g.destroy();
    const v = fit(this);
    const msg = label(this, v.W / 2, v.H / 2, t('kd.loading'), 30);
    void buildTextures(this).then(() => {
      msg.destroy();
      GameKit.on((m) => {
        if (m.type === 'launch') {
          if (m.payload.settings?.sound === false) Sfx.setMuted(true);
          if (m.payload.chef !== undefined) void buildChefTextures(this, m.payload.chef);
          // The app's language: redraw the title screen in it if that is what is showing.
          if (setLocale(m.payload.locale) && this.scene.isActive('title')) this.scene.get('title').scene.restart();
        } else if (m.type === 'chefChanged') void buildChefTextures(this, m.payload.chef);
        else if (m.type === 'pause' || m.type === 'resume') this.game.events.emit('kit-pause', m.type === 'pause');
      });
      GameKit.ready();
      this.scene.start('title');
    });
  }
}
