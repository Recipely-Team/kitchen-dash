import { Cell, type CellType, type Entity, type IngredientKey, type Level } from './level-model';

/**
 * Builds a level from design-language calls instead of a hand-typed grid.
 * Coordinates are tiles: x is the column, y the row (0 = top). For things that stand on
 * something, y is the row they occupy (the solid is at y + 1).
 */
export class LevelBuilder {
  private readonly cells: CellType[][];
  private readonly entities: Entity[] = [];
  private readonly water: [number, number][] = [];
  private ingredientSlot = 0;

  constructor(
    private readonly meta: Pick<Level, 'id' | 'name' | 'recipe' | 'theme' | 'ingredients' | 'parSeconds'>,
    readonly width: number,
    readonly height = 14,
  ) {
    this.cells = Array.from({ length: height }, () => Array<CellType>(width).fill(Cell.Empty));
  }

  /** Counter from column a to b (inclusive), its top surface at row `top`, down to the floor. */
  ground(a: number, b: number, top = 11): this {
    return this.fill(a, b, top, this.height - 1, Cell.Counter);
  }

  /** Floating counter block a..b, rows top..bottom. */
  counter(a: number, b: number, top: number, bottom: number): this {
    return this.fill(a, b, top, bottom, Cell.Counter);
  }

  biscuits(x: number, y: number, len = 1): this {
    return this.fill(x, x + len - 1, y, y, Cell.Biscuit);
  }

  shelf(x: number, y: number, len: number): this {
    return this.fill(x, x + len - 1, y, y, Cell.Shelf);
  }

  /** Sink water over columns a..b; no ground there. */
  sink(a: number, b: number): this {
    this.water.push([a, b]);
    return this;
  }

  start(x: number, y: number): this {
    return this.add({ kind: 'start', x, y });
  }
  goal(x: number, y: number): this {
    return this.add({ kind: 'goal', x, y });
  }
  checkpoint(x: number, y: number): this {
    return this.add({ kind: 'checkpoint', x, y });
  }
  star(x: number, y: number): this {
    return this.add({ kind: 'star', x, y });
  }
  /** A horizontal row of stars. */
  stars(x: number, y: number, count: number, step = 1): this {
    for (let i = 0; i < count; i++) this.star(x + i * step, y);
    return this;
  }
  /** An arc of stars that traces a jump: from x, `count` stars, peaking `rise` rows above y. */
  starArc(x: number, y: number, count: number, rise = 2): this {
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      this.star(x + i, y - Math.round(rise * 4 * t * (1 - t) * 10) / 10);
    }
    return this;
  }
  /** The next recipe ingredient, in recipe order. */
  ingredient(x: number, y: number): this {
    return this.add({ kind: 'ingredient', x, y, slot: this.ingredientSlot++ });
  }
  sprout(x: number, y: number): this {
    return this.add({ kind: 'sprout', x, y });
  }
  pea(x: number, y: number): this {
    return this.add({ kind: 'pea', x, y });
  }
  spring(x: number, y: number): this {
    return this.add({ kind: 'spring', x, y });
  }
  burner(x: number, y: number, phase = 0): this {
    return this.add({ kind: 'burner', x, y, phase });
  }
  /** A serving tray two tiles wide at row y, swinging dx/dy tiles each way over `period` seconds. */
  mover(x: number, y: number, dx: number, dy: number, period = 3.2): this {
    return this.add({ kind: 'mover', x, y, dx, dy, period });
  }
  decor(x: number, y: number, art: 'window' | 'utensils' | 'jars'): this {
    return this.add({ kind: 'decor', x, y, art });
  }

  build(): Level {
    return { ...this.meta, width: this.width, height: this.height, cells: this.cells, water: this.water, entities: this.entities };
  }

  private add(e: Entity): this {
    this.entities.push(e);
    return this;
  }

  private fill(a: number, b: number, top: number, bottom: number, cell: CellType): this {
    for (let y = top; y <= bottom; y++) {
      const row = this.cells[y];
      if (row === undefined) continue;
      for (let x = a; x <= b; x++) if (x >= 0 && x < this.width) row[x] = cell;
    }
    return this;
  }
}

export type { IngredientKey };
