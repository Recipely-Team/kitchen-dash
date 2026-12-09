import * as Phaser from 'phaser';
import { TILE } from '../config';
import { spriteArt, type SpriteArt } from '../art/sprite-art';
import { tileSvgs } from '../art/tile-art';
import { jarsArt, themes, utensilsArt, wallArt, waterFillArt, waterTopArt, windowArt } from '../art/backdrop-art';
import { chefSvg, chefWalkSvg, defaultChefLook } from '../chef/chef-art.generated.js';

/** Supersampling: art is rasterised at this scale and drawn at 1/SS, so it stays sharp on phones. */
export const SS = 2;

/** Chef moods the game uses; the app's rig draws each one. */
export const ChefTex = ['idle', 'happy', 'surprised', 'sorry', 'success', 'hello'] as const;
export type ChefMoodKey = (typeof ChefTex)[number];
/** Walk-cycle frames (`chef-walk-0` … `chef-walk-3`): feet step, body bobs, arms swing. */
export const CHEF_WALK_FRAMES = 4;
export const CHEF_W = 96;
export const CHEF_H = Math.round((CHEF_W * 276) / 240);

const sized = (svg: string, w: number, h: number): string => svg.replace(/<svg([^>]*?)width="[^"]*"([^>]*?)height="[^"]*"/, `<svg$1width="${w}"$2height="${h}"`);

const loadImage = (svg: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('svg failed'));
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  });

const addSvg = async (scene: Phaser.Scene, key: string, svg: string, w: number, h: number): Promise<void> => {
  if (scene.textures.exists(key)) scene.textures.remove(key);
  const img = await loadImage(sized(svg, w * SS, h * SS));
  scene.textures.addImage(key, img);
};

const addArt = (scene: Phaser.Scene, key: string, a: SpriteArt): Promise<void> => addSvg(scene, key, a.svg, a.w, a.h);

/**
 * Chef textures for one look; called again when the app sends a new look (Game Kit `launch`,
 * `chefChanged`). Each mood is a canvas texture that is repainted in place: removing a texture that
 * images on screen still use crashes Phaser ("reading 'resolution'"), so the key never goes away.
 */
export const buildChefTextures = async (scene: Phaser.Scene, look: unknown = defaultChefLook): Promise<void> => {
  const w = CHEF_W * SS;
  const h = CHEF_H * SS;
  const frames: { key: string; svg: string }[] = [
    ...ChefTex.map((mood) => ({ key: `chef-${mood}`, svg: chefSvg(look, mood) })),
    ...Array.from({ length: CHEF_WALK_FRAMES }, (_, i) => ({ key: `chef-walk-${i}`, svg: chefWalkSvg(look, i) })),
  ];
  const imgs = await Promise.all(frames.map((f) => loadImage(sized(f.svg.replace('<svg ', `<svg width="${CHEF_W}" height="${CHEF_H}" `), w, h))));
  frames.forEach(({ key }, i) => {
    const img = imgs[i];
    if (img === undefined) return;
    const existing = scene.textures.exists(key) ? scene.textures.get(key) : null;
    if (existing !== null && !(existing instanceof Phaser.Textures.CanvasTexture)) return;
    const tex = existing ?? scene.textures.createCanvas(key, w, h);
    if (tex === null) return;
    tex.context.clearRect(0, 0, w, h);
    tex.context.drawImage(img, 0, 0, w, h);
    tex.refresh();
  });
};

/** All art, rasterised once at boot. The tileset is one strip so the tilemap can use it. */
export const buildTextures = async (scene: Phaser.Scene): Promise<void> => {
  const tiles = tileSvgs();
  const imgs = await Promise.all(tiles.map((s) => loadImage(sized(s, TILE * SS, TILE * SS))));
  const strip = scene.textures.createCanvas('tiles', TILE * SS * imgs.length, TILE * SS);
  if (strip === null) throw new Error('canvas texture');
  imgs.forEach((img, i) => strip.context.drawImage(img, i * TILE * SS, 0));
  strip.refresh();

  const jobs: Promise<void>[] = Object.entries(spriteArt).map(([k, a]) => addArt(scene, k, a));
  for (const [name, t] of Object.entries(themes)) {
    jobs.push(addArt(scene, `wall-${name}`, wallArt(t)), addArt(scene, `window-${name}`, windowArt(t)));
  }
  jobs.push(addArt(scene, 'utensils', utensilsArt()), addArt(scene, 'jars', jarsArt()), addArt(scene, 'water-top', waterTopArt()), addArt(scene, 'water-fill', waterFillArt()));
  jobs.push(buildChefTextures(scene));
  await Promise.all(jobs);
};
