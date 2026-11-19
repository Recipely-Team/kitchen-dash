---
name: phaser-performance
description: Keeping Kitchen Dash (Phaser 4) at 60 fps on phones inside the Recipely WebView — measuring, atlases and batching, Text vs BitmapText, overdraw, shader pre-touch, render scale. Use for any change to rendering, textures, HUD text or scenes, and whenever the game stutters.
---

# Phaser performance (Kitchen Dash)

Research and sources: `docs/research/performance.md`.

## Measure
- `game.loop.actualFps` and worst frame over 5 s in a running level (dev overlay); on a device via `chrome://inspect` / Safari Web Inspector.
- Count draw calls with the browser's WebGL inspector before and after a change.

## Rules
1. Every sprite frame lives in an atlas (≥ 1 px padding); no stray single-image textures in gameplay.
2. Score, timers and counters: update `Text` only when the value changes, or use `BitmapText`.
3. One full-screen layer at a time; the pause dim is the only exception.
4. Pre-touch shaders and generate textures at boot, never mid-level.
5. Keep render scale K ≤ 1.75 (`src/systems/view.ts`); lower it adaptively if frames stay > 20 ms.
6. No allocations in `update()` loops; pool bullets/ingredients/particles.

## Done means
fps before/after in the commit message, `npx vitest run` green, a level played through in a phone-size landscape viewport.
