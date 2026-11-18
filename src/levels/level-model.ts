import type { SpriteKey } from '../art/sprite-art';

/** Solid kinds in the grid. Tiles are auto-shaped (edges, tops) when the level is built. */
export const Cell = { Empty: 0, Counter: 1, Biscuit: 2, Shelf: 3 } as const;
export type CellType = (typeof Cell)[keyof typeof Cell];

export type IngredientKey = Extract<SpriteKey, 'tomato' | 'cheese' | 'basil' | 'mushroom' | 'egg' | 'berry' | 'flour' | 'milk'>;

/** Everything placed on the grid, in tile coordinates (x = column, y = the row it stands on). */
export type Entity =
  | { kind: 'start'; x: number; y: number }
  | { kind: 'goal'; x: number; y: number }
  | { kind: 'checkpoint'; x: number; y: number }
  | { kind: 'star'; x: number; y: number }
  | { kind: 'ingredient'; x: number; y: number; slot: number }
  | { kind: 'sprout'; x: number; y: number }
  | { kind: 'pea'; x: number; y: number }
  | { kind: 'spring'; x: number; y: number }
  | { kind: 'burner'; x: number; y: number; phase: number }
  | { kind: 'mover'; x: number; y: number; dx: number; dy: number; period: number }
  | { kind: 'decor'; x: number; y: number; art: 'window' | 'utensils' | 'jars' };

export interface Level {
  readonly id: string;
  readonly name: string;
  readonly recipe: string;
  readonly theme: 'morning' | 'sunset' | 'night';
  readonly ingredients: readonly IngredientKey[];
  readonly width: number;
  readonly height: number;
  readonly cells: readonly CellType[][];
  /** Columns whose bottom is sink water (a fall there costs a heart). */
  readonly water: readonly [number, number][];
  readonly entities: readonly Entity[];
  /** Seconds a good run takes; used for the time bonus. */
  readonly parSeconds: number;
}
