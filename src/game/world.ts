import { screenOrigin, viewSize } from '../systems/view';
import type * as Phaser from 'phaser';
import { Depth, TILE } from '../config';
import { TileIndex } from '../art/tile-art';
import { SS } from '../systems/textures';
import { Cell, type Level } from '../levels/level-model';

const at = (l: Level, x: number, y: number): number => (x < 0 || x >= l.width ? Cell.Counter : y < 0 ? Cell.Empty : (l.cells[y]?.[x] ?? Cell.Counter));

/** Picks the tile art for one cell from its neighbours (lip on top, side panels on open edges). */
export const tileFor = (l: Level, x: number, y: number): number | null => {
  const c = at(l, x, y);
  if (c === Cell.Empty) return null;
  if (c === Cell.Biscuit) return TileIndex.Biscuit;
  if (c === Cell.Shelf) {
    const L = at(l, x - 1, y) === Cell.Shelf;
    const R = at(l, x + 1, y) === Cell.Shelf;
    return L && R ? TileIndex.Shelf : !L && R ? TileIndex.ShelfLeft : L && !R ? TileIndex.ShelfRight : TileIndex.Shelf;
  }
  const isCounter = (cx: number, cy: number): boolean => at(l, cx, cy) === Cell.Counter;
  const top = !isCounter(x, y - 1);
  const L = !isCounter(x - 1, y);
  const R = !isCounter(x + 1, y);
  if (top) return L && R ? TileIndex.CounterTopSingle : L ? TileIndex.CounterTopLeft : R ? TileIndex.CounterTopRight : TileIndex.CounterTop;
  if (L && R) return TileIndex.CabinetSingle;
  if (L) return TileIndex.CabinetLeft;
  if (R) return TileIndex.CabinetRight;
  return (x + y * 3) % 4 === 0 ? TileIndex.Cabinet : TileIndex.Drawer;
};

export interface World {
  readonly solids: Phaser.Physics.Arcade.StaticGroup;
  readonly shelves: Phaser.Physics.Arcade.StaticGroup;
  readonly water: Phaser.GameObjects.Zone[];
}

/**
 * Draws the level's tiles and builds its collision.
 *
 * - **Drawing:** one image per cell from the tileset strip (WebGL batches them into few draws).
 * - **Collision:** solid cells are merged into horizontal runs, one static body per run, so the
 *   chef never snags on a seam; shelves are one-way (only their top collides).
 */
export const buildWorld = (scene: Phaser.Scene, level: Level): World => {
  const tex = scene.textures.get('tiles');
  for (let i = 0; i < 13; i++) if (!tex.has(String(i))) tex.add(String(i), 0, i * TILE * SS, 0, TILE * SS, TILE * SS);

  for (let y = 0; y < level.height; y++) {
    for (let x = 0; x < level.width; x++) {
      const t = tileFor(level, x, y);
      if (t !== null) scene.add.image(x * TILE, y * TILE, 'tiles', String(t)).setOrigin(0).setScale(1 / SS).setDepth(Depth.tiles);
    }
  }

  const solids = scene.physics.add.staticGroup();
  const shelves = scene.physics.add.staticGroup();
  const addRun = (x0: number, x1: number, y: number, kind: number): void => {
    const isShelf = kind === Cell.Shelf;
    const h = isShelf ? 18 : TILE;
    const zone = scene.add.zone((x0 * TILE + (x1 + 1) * TILE) / 2, y * TILE + h / 2 + (isShelf ? 4 : 0), (x1 - x0 + 1) * TILE, h);
    (isShelf ? shelves : solids).add(zone);
    const body = zone.body as Phaser.Physics.Arcade.StaticBody;
    if (isShelf) {
      body.checkCollision.down = false;
      body.checkCollision.left = false;
      body.checkCollision.right = false;
    }
  };
  for (let y = 0; y < level.height; y++) {
    let x = 0;
    while (x < level.width) {
      const c = at(level, x, y);
      if (c === Cell.Empty) {
        x++;
        continue;
      }
      const solidKind = c === Cell.Shelf ? Cell.Shelf : Cell.Counter;
      let e = x;
      while (e + 1 < level.width && (at(level, e + 1, y) === Cell.Shelf ? Cell.Shelf : at(level, e + 1, y) === Cell.Empty ? -1 : Cell.Counter) === solidKind) e++;
      addRun(x, e, y, solidKind);
      x = e + 1;
    }
  }

  const water: Phaser.GameObjects.Zone[] = [];
  const waterTop = 11.55 * TILE;
  for (const [a, b] of level.water) {
    const w = (b - a + 1) * TILE;
    scene.add
      .tileSprite(a * TILE, waterTop, w * SS, 40 * SS, 'water-top')
      .setOrigin(0)
      .setScale(1 / SS)
      .setDepth(Depth.water)
      .setName('wave');
    scene.add
      .tileSprite(a * TILE, waterTop + 36, w * SS, (level.height * TILE - waterTop) * SS, 'water-fill')
      .setOrigin(0)
      .setScale(1 / SS)
      .setDepth(Depth.water);
    const z = scene.add.zone(a * TILE + w / 2, waterTop + 40 + 200, w, 400);
    scene.physics.add.existing(z, true);
    water.push(z);
  }
  return { solids, shelves, water };
};

/** Parallax kitchen behind the level: tiled wall, then windows, utensils and jars at their depths. */
export const buildBackdrop = (scene: Phaser.Scene, level: Level): Phaser.GameObjects.TileSprite => {
  const o = screenOrigin(scene);
  const v = viewSize(scene);
  const wall = scene.add
    .tileSprite(o.x, o.y, v.W * SS, v.H * SS, `wall-${level.theme}`)
    .setOrigin(0)
    .setScale(1 / SS)
    .setScrollFactor(0)
    .setDepth(Depth.backdrop);
  const shade = scene.add.graphics().setScrollFactor(0).setDepth(Depth.backdrop + 1);
  shade.fillGradientStyle(0xffffff, 0xffffff, 0x7a4a2a, 0x7a4a2a, 0, 0, 0.16, 0.16);
  shade.fillRect(o.x, o.y, v.W, v.H);
  for (const e of level.entities) {
    if (e.kind !== 'decor') continue;
    const key = e.art === 'window' ? `window-${level.theme}` : e.art;
    const factor = e.art === 'window' ? 0.55 : 0.75;
    scene.add
      .image(e.x * TILE * factor + o.x * (1 - factor), e.y * TILE, key)
      .setOrigin(0)
      .setScale(1 / SS)
      .setScrollFactor(factor, 1)
      .setDepth(Depth.decor)
      .setAlpha(e.art === 'window' ? 0.95 : 0.5);
  }
  return wall;
};
