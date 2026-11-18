import { LevelBuilder } from './level-builder';

/**
 * 2 · Sunset Bakery — pancakes (egg, milk, flour, berry). Builds on level 1:
 * A. a biscuit stair of single blocks; the egg sits on top.
 * B. a burner wave (phases offset) you cross by reading the rhythm.
 * C. the long sink: slide tray, island, lift, island with a spring up to the milk shelf.
 * — checkpoint —
 * D. a zig-zag shelf climb (flour at the top), sprouts patrolling the shelves, a biscuit bridge down.
 * E. sinks and burners alternate; a spring before a gap is the only way to the berry.
 * F. peas in a pack, a last biscuit stair, a lift over the sink, the pot.
 */
export const level2 = new LevelBuilder(
  { id: 'kd-2', name: 'Sunset Bakery', recipe: 'Pancakes', theme: 'sunset', ingredients: ['egg', 'milk', 'flour', 'berry'], parSeconds: 115 },
  170,
)
  // A
  .decor(2, 2, 'window')
  .ground(0, 20)
  .start(2, 10)
  .starArc(4, 9, 4, 1)
  .biscuits(10, 9, 1)
  .biscuits(12, 7, 1)
  .biscuits(14, 5, 1)
  .stars(10, 8, 1)
  .stars(12, 6, 1)
  .ingredient(14, 4)
  .sprout(18, 10)
  // B
  .decor(22, 1, 'utensils')
  .ground(21, 36)
  .burner(23, 10, 0)
  .burner(25, 10, 0.15)
  .burner(27, 10, 0.3)
  .burner(31, 10, 0.55)
  .burner(33, 10, 0.7)
  .stars(23, 8, 5)
  .stars(31, 8, 3)
  .pea(35, 10)
  // C
  .sink(37, 59)
  .mover(39, 9, 1.5, 0, 2.6)
  .stars(38, 7, 4)
  .counter(44, 45, 8, 13)
  .stars(44, 6, 2)
  .mover(48, 7, 0, 2, 3)
  .counter(52, 53, 9, 13)
  .spring(53, 8)
  .stars(53, 4, 1)
  .shelf(54, 3, 5)
  .stars(54, 2, 3)
  .ingredient(57, 2)
  .mover(56, 9, 1.2, 0, 2.4)
  .ground(60, 95)
  .checkpoint(62, 10)
  // D
  .decor(64, 1, 'jars')
  .shelf(65, 9, 3)
  .shelf(69, 7, 3)
  .shelf(65, 5, 3)
  .shelf(69, 3, 3)
  .stars(65, 8, 3)
  .stars(69, 6, 3)
  .stars(65, 4, 3)
  .sprout(66, 4)
  .ingredient(71, 2)
  .biscuits(74, 6, 6)
  .stars(74, 5, 6)
  .pea(77, 10)
  .pea(83, 10)
  .sprout(88, 10)
  .decor(86, 2, 'window')
  // E
  .ground(96, 104)
  .sink(105, 108)
  .starArc(104, 9, 6, 2)
  .ground(109, 116)
  .burner(111, 10, 0.3)
  .spring(115, 10)
  .sink(117, 121)
  .biscuits(118, 4, 3)
  .ingredient(119, 3)
  .stars(118, 3, 1)
  .stars(120, 3, 1)
  .mover(118, 9, 1, 0, 2.2)
  .ground(122, 130)
  .burner(125, 10, 0.6)
  .burner(127, 10, 0.9)
  .stars(124, 8, 5)
  // F
  .ground(131, 150)
  .decor(132, 1, 'utensils')
  .pea(134, 10)
  .pea(137, 10)
  .sprout(139, 10)
  .biscuits(142, 9, 1)
  .biscuits(144, 7, 1)
  .biscuits(146, 5, 1)
  .stars(146, 4, 1)
  .starArc(147, 6, 4, 1)
  .sink(151, 154)
  .mover(152, 9, 0, 1, 2.4)
  .ground(155, 169)
  .decor(157, 2, 'window')
  .stars(156, 9, 3)
  .goal(164, 10)
  .build();
