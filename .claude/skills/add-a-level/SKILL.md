---
name: add-a-level
description: Adding or changing a Kitchen Dash level — the LevelBuilder API, platforms, movers, springs and hazards, the reachability and physics rules, and the tests that must pass. Use for any level, recipe or ingredient change.
---

# Adding a level

- **Files**: `src/levels/level-N.ts` built with `src/levels/level-builder.ts`; register it in `src/levels/levels.ts`; shapes in `level-model.ts`.
- **A level**: a theme, a recipe and its ingredients, platforms, moving platforms (`moverVelocity` follows the path's derivative — never distance / frame time, which made trays shake), springs (`springVelocity` 1620; the spring arms once per landing, so no endless bouncing), hazards and the goal.
- **Reachability**: every ingredient and the goal must be reachable with a normal jump or a spring; the level tests check jump heights and gaps — an unreachable shelf shipped once.
- **Respawn** uses `arcade.reset` so the chef never sinks into a counter.
- **Tests**: `npx vitest run` (level shapes, reachability, mover paths).
- **Check it plays** on a phone-size landscape viewport with the touch pad, then deploy with the `recipely-host` skill.
