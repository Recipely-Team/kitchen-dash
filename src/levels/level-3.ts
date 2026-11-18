import { LevelBuilder } from './level-builder';

/**
 * 3 · Moonlight Diner — a midnight omelette (egg, mushroom, cheese, tomato). Everything learned, combined:
 * A. a shelf staircase to the egg; a pea guards the landing.
 * B. the long sink: slide tray, island, lift, high island, slide tray.
 * — checkpoint —
 * C. a burner corridor with a shelf route above it; a sprout patrols the shelf, the mushroom waits at its end.
 * D. a spring to the high shelf (cheese), a biscuit bridge down over a pea pack.
 * E. sink, burner, sink: a lift and two trays; the tomato rests on the middle island.
 * — checkpoint —
 * F. the last climb: biscuit stairs, a lift over the sink, the pot under the moon.
 */
export const level3 = new LevelBuilder(
  { id: 'kd-3', name: 'Moonlight Diner', recipe: 'Midnight Omelette', theme: 'night', ingredients: ['egg', 'mushroom', 'cheese', 'tomato'], parSeconds: 125 },
  176,
)
  // A
  .decor(2, 2, 'window')
  .ground(0, 22)
  .start(2, 10)
  .starArc(4, 9, 4, 1)
  .shelf(8, 9, 3)
  .shelf(12, 7, 3)
  .shelf(16, 5, 3)
  .stars(8, 8, 3)
  .stars(12, 6, 3)
  .ingredient(17, 4)
  .pea(20, 10)
  // B
  .decor(24, 1, 'jars')
  .sink(23, 44)
  .mover(25, 9, 2, 0, 2.6)
  .stars(25, 7, 3)
  .counter(30, 31, 8, 13)
  .stars(30, 7, 2)
  .mover(34, 8, 0, 2, 3)
  .counter(37, 38, 7, 13)
  .stars(37, 6, 2)
  .mover(41, 8, 1.5, 0, 2.4)
  .stars(41, 6, 3)
  .ground(45, 72)
  .checkpoint(47, 10)
  // C
  .decor(50, 1, 'utensils')
  .burner(52, 10, 0)
  .burner(54, 10, 0.2)
  .burner(56, 10, 0.4)
  .burner(58, 10, 0.6)
  .shelf(51, 9, 9)
  .stars(51, 8, 9)
  .sprout(55, 8)
  .ingredient(59, 8)
  .pea(64, 10)
  .sprout(68, 10)
  // D
  .ground(73, 100)
  .spring(75, 10)
  .shelf(77, 5, 4)
  .stars(77, 4, 3)
  .ingredient(80, 4)
  .biscuits(82, 5, 6)
  .stars(82, 4, 6)
  .pea(86, 10)
  .pea(90, 10)
  .sprout(95, 10)
  .decor(92, 2, 'window')
  // E
  .sink(101, 104)
  .mover(102, 9, 0, 1, 2.4)
  .starArc(100, 8, 6, 2)
  .ground(105, 112)
  .burner(108, 10, 0.3)
  .sink(113, 124)
  .mover(115, 9, 1.5, 0, 2.4)
  .counter(118, 119, 8, 13)
  .ingredient(118, 7)
  .stars(119, 7, 1)
  .mover(122, 9, 1, 0, 2.2)
  .ground(125, 148)
  .checkpoint(127, 10)
  // F
  .decor(130, 1, 'utensils')
  .pea(132, 10)
  .pea(135, 10)
  .biscuits(139, 9, 1)
  .biscuits(141, 7, 1)
  .biscuits(143, 5, 1)
  .stars(139, 8, 1)
  .stars(141, 6, 1)
  .stars(143, 4, 1)
  .sprout(146, 10)
  .sink(149, 152)
  .mover(150, 9, 0, 1, 2.4)
  .ground(153, 175)
  .decor(158, 2, 'window')
  .stars(155, 9, 4)
  .goal(170, 10)
  .build();
