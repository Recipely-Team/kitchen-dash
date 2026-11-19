# CLAUDE.md — Kitchen Dash

A kitchen platformer (Phaser 4, TypeScript, Vite) starring the Recipely chef. An independent system on
Cloudflare Pages (`recipely-kitchen-dash.pages.dev`), opened inside the Recipely app in landscape.

## Layout
- `src/levels/` — three levels built with `level-builder.ts`; `src/game/` — player, movers, controls, run state.
- `src/scenes/` — boot, menu, play, HUD (hearts, stars, recipe card, pause, touch buttons).
- `src/systems/` — `game-kit.ts` (Recipely host bridge, `HOST_CLOSE_ROOM`), `view.ts` (render scale K ≤ 1.75), textures, sfx.
- `src/chef/` — the Recipely chef rig, bundled by `npm run chef` from the Recipely app's sources; repainted in place when the app sends the player's look.
- `docs/research/` — performance research with sources.

## Commands
`npm run dev` · `npm test` · `npm run typecheck` · `npm run build` · deploy: see the `recipely-host` skill.

## Rules
- **Physics are tested**: movers, springs and reachability have unit tests; a level change keeps them green.
- **Deploying is going live**: a Pages deploy reaches every installed Recipely app on its next open.
- **Keep the top-left free when hosted** (the app's close button).
- **GitHub**: one write at a time (push, PR, merge), each after the previous result. Never bursts.
- English only in code, comments and docs.

## Skills (`.claude/skills/`)
| Skill | Use when |
|---|---|
| `phaser-performance` | rendering, textures, HUD text, scenes, stutter |
| `add-a-level` | levels, recipes, ingredients, platforms, springs |
| `recipely-host` | Game Kit, launch token, close-button room, deploy, catalogue row |
