import * as Phaser from 'phaser';
import '@fontsource/baloo-2/800.css';
import { VIEW_HEIGHT, VIEW_WIDTH } from './config';
import { BootScene } from './scenes/boot-scene';
import { TitleScene } from './scenes/title-scene';
import { GameScene } from './scenes/game-scene';
import { HudScene } from './scenes/hud-scene';
import { CompleteScene } from './scenes/complete-scene';
import { Controls } from './game/controls';
import { K } from './systems/view';

/**
 * Kitchen Dash — an original side-scrolling platformer for Recipely's chef.
 * Height is fixed at 720; width expands to the screen (EXPAND), so phones see more level, not bars.
 */
// The rounded game font ships with the game; text drawn before it loads would keep the fallback.
// Sample text pulls in the Latin-ext and Devanagari subsets too, so canvas text never draws a fallback glyph.
await document.fonts.load('800 32px "Baloo 2"', 'Aşğıçöüé अ').catch(() => undefined);

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#2b1d17',
  scale: { mode: Phaser.Scale.EXPAND, autoCenter: Phaser.Scale.CENTER_BOTH, width: VIEW_WIDTH * K, height: VIEW_HEIGHT * K },
  physics: { default: 'arcade', arcade: { gravity: { x: 0, y: 2300 }, fps: 120, debug: false } },
  input: { activePointers: 4 },
  render: { antialias: true, roundPixels: false, powerPreference: 'high-performance' },
  fps: { target: 60, smoothStep: true },
  scene: [BootScene, TitleScene, GameScene, HudScene, CompleteScene],
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) game.events.emit('kit-pause', true);
});

// Test hooks: drive and inspect the game from the console or an automated browser.
Object.assign(window as object, { __game: game, __controls: Controls });
