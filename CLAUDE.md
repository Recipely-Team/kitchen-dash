# CLAUDE.md — Kitchen Dash

A kitchen platformer (Phaser 4, TypeScript, Vite) starring the Recipely chef. An independent system on
Cloudflare Pages (`recipely-kitchen-dash.pages.dev`), opened inside the Recipely app in landscape.

## Layout
- `src/levels/` — three levels built with `level-builder.ts`; `src/game/` — player, movers, controls, run state.
- `src/scenes/` — boot, menu, play, HUD (hearts, stars, recipe card, pause, touch buttons).
- `src/systems/` — `game-kit.ts` (Recipely host bridge, `HOST_CLOSE_ROOM`), `view.ts` (render scale K ≤ 1.5), textures, sfx.
- `src/chef/` — the Recipely chef rig, bundled by `npm run chef` from the Recipely app's sources; repainted in place when the app sends the player's look.
- `docs/research/` — performance research with sources.

## Commands
`npm run dev` · `npm run check` (typecheck + lint + tests) · `npm run build` · deploy: see the `recipely-host` skill.
CI runs `check`, `build` and `check:size` (JS gzip budget 440 KB — raise it only as a stated decision) on every PR and push to `main`.
Lint (`eslint.config.js`) is the games' shared readability block; files over 300 lines are listed there and the list only shrinks.

## Rules
- **Physics are tested**: movers, springs and reachability have unit tests; a level change keeps them green.
- **Deploying is going live**: a Pages deploy reaches every installed Recipely app on its next open.
- **Keep the top-left free when hosted** (the app's close button).
- **Outside services** (GitHub, Cloudflare, Firebase, stores…): never poll, never create repos or accounts, few and batched writes — the owner's GitHub account was suspended twice in Nov 2026 for automated activity. Limits and rules: `~/.claude/docs/third-party-limits.md`, enforced by the `github-guard` / `services-guard` hooks. A Pages deploy counts too: batch changes into one deploy.
- English only in code, comments and docs.

## Skills (`.claude/skills/`)
| Skill | Use when |
|---|---|
| `phaser-performance` | rendering, textures, HUD text, scenes, stutter |
| `add-a-level` | levels, recipes, ingredients, platforms, springs |
| `recipely-host` | Game Kit, launch token, close-button room, deploy, catalogue row |
