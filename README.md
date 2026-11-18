# Kitchen Dash

An original side-scrolling platformer starring Recipely's chef. The chef runs through a kitchen,
collects the ingredients of a recipe, and finishes the level by jumping into the pot. It is a game
in the platformer genre; it copies no existing game's characters, levels, art or music.

Built for the game platform planned in Recipely PR #688 (`docs/chef-and-games-plan.md`,
`docs/games-architecture-research.md`): a web game made with **Phaser 4.2.1** that runs inside the
Recipely app's WebView and talks to the app only through **Game Kit v1** messages.

## Run

```bash
npm install
npm run dev        # http://localhost:5173 (keyboard: arrows / WASD, jump: Space / Z / Up)
npm test           # level design checks (vitest)
npm run typecheck
npm run build      # dist/: one HTML file + one JS bundle (~400 KB gzipped, engine included)
npm run chef       # re-bundle the chef drawing from ../recipely after the rig changes
```

## What is in it

| Area | Where | Notes |
|---|---|---|
| Chef | `src/chef/chef-art.generated.js` | The app's own chef rig (`recipely/src/presentation/base/widgets/chef`), bundled by `scripts/build-chef.mjs`; any look the app sends is redrawn |
| Feel | `src/config.ts`, `src/game/player.ts` | Coyote time, jump buffer, variable jump, apex hang, faster fall, squash and stretch |
| Levels | `src/levels/level-1.ts`, `level-2.ts` | Written with `LevelBuilder` calls; each beat teaches one idea |
| Level checks | `tests/levels.test.ts` | Start/goal, every ingredient once, nothing buried, every gap jumpable, no wall too tall |
| Art | `src/art/*.ts` | All vector (SVG strings), rasterised at 2× on boot; no image files |
| Sound | `src/systems/sfx.ts` | Synthesised with Web Audio; no audio files |
| Host bridge | `src/systems/game-kit.ts` | `ready`, `score.submit`, `haptic`, `exit` out; `launch`, `pause`, `resume`, `chefChanged` in |

## Measured (desktop Chrome, 2026-11-18)

- 60 fps steady while running and jumping, WebGL renderer, ~635 game objects in level 1.
- Jump height 2.92 tiles, run speed 430 px/s (as designed in `Feel`).
- Bundle 1.47 MB raw / 399 KB gzipped.

Not yet measured: real phones (the Phase 1 device bake-off in the plan), and running inside the
Recipely WebView (needs `react-native-webview`, a native dependency the owner has to approve).
