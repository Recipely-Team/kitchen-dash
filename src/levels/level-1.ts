import { LevelBuilder } from './level-builder';

/**
 * 1 · Morning Pantry — cook a Margherita (tomato, cheese, basil, mushroom).
 *
 * Teaching order, one idea per beat:
 * A. run, jump, a shelf, the first ingredient on top of it, a first slow sprout.
 * B. a short sink gap with a star arc that shows the jump.
 * C. a biscuit staircase up to a high shelf: the cheese rewards climbing.
 * D. burners on a timer, with a safe shelf route above for careful players.
 * — checkpoint (tomato timer) —
 * E. the sink: a sliding tray, an island, a rising tray.
 * F. a jelly spring launches to the top shelf (basil); peas guard the low road.
 * G. counters step up; the mushroom waits on a ledge past the top step.
 * H. a last gap with a lift, then the pot.
 */
export const level1 = new LevelBuilder(
  { id: 'kd-1', name: 'Morning Pantry', recipe: 'Margherita', theme: 'morning', ingredients: ['tomato', 'cheese', 'basil', 'mushroom'], parSeconds: 95 },
  158,
)
  // A
  .decor(3, 2, 'window')
  .decor(16, 1, 'utensils')
  .ground(0, 25)
  .start(2, 10)
  .stars(6, 9, 3)
  .shelf(11, 8, 4)
  .stars(11, 7, 3)
  .ingredient(14, 7)
  .sprout(21, 10)
  // B
  .sink(26, 28)
  .starArc(25, 9, 5, 2)
  .ground(29, 50)
  // C
  .decor(31, 1, 'jars')
  .biscuits(33, 9, 2)
  .biscuits(36, 7, 2)
  .shelf(39, 5, 6)
  .stars(39, 4, 4)
  .ingredient(44, 4)
  .sprout(42, 10)
  .sprout(48, 10)
  // D
  .ground(51, 68)
  .decor(52, 1, 'window')
  .biscuits(52, 9, 1)
  .shelf(53, 8, 10)
  .stars(54, 7, 8)
  .burner(55, 10, 0)
  .burner(58, 10, 0.33)
  .burner(61, 10, 0.66)
  .stars(64, 9, 2)
  .checkpoint(67, 10)
  // E
  .sink(69, 85)
  .mover(71, 9, 2, 0, 3.2)
  .stars(70, 7, 4)
  .counter(77, 78, 9, 13)
  .star(77, 7)
  .star(78, 7)
  .mover(81, 8, 0, 1.5, 2.8)
  .starArc(80, 6, 5, 1)
  .ground(86, 112)
  // F
  .decor(88, 1, 'utensils')
  .spring(88, 10)
  .stars(88, 5, 1)
  .stars(88, 3, 1)
  .shelf(90, 3, 9)
  .stars(90, 2, 6)
  .ingredient(97, 2)
  .biscuits(94, 8, 3)
  .stars(94, 7, 3)
  .pea(92, 10)
  .pea(101, 10)
  .sprout(108, 10)
  // G
  .ground(113, 118, 9)
  .ground(119, 124, 7)
  .decor(115, 1, 'jars')
  .stars(114, 8, 3)
  .stars(120, 6, 3)
  .pea(122, 6)
  .ground(125, 142, 11)
  .shelf(126, 5, 3)
  .ingredient(127, 4)
  .stars(126, 4, 1)
  .sprout(132, 10)
  .sprout(137, 10)
  // H
  .sink(143, 146)
  .mover(144, 9, 0, 1.2, 2.6)
  .starArc(142, 8, 6, 2)
  .ground(147, 157)
  .decor(148, 2, 'window')
  .stars(148, 9, 2)
  .goal(153, 10)
  .build();
