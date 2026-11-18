import { level1 } from './level-1';
import { level2 } from './level-2';
import { level3 } from './level-3';
import type { Level } from './level-model';

/** The level list, in play order. */
export const levels: readonly Level[] = [level1, level2, level3];
