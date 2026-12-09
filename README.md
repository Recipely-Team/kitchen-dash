<div align="center">

# 🍕 Kitchen Dash

### A kitchen platformer starring the Recipely chef.

Run along the counters, hop across the shelves, ride the trays over the sink<br/>
and collect every ingredient of the recipe. Then jump into the pot to cook it.

[![Play now](https://img.shields.io/badge/play-recipely--kitchen--dash.pages.dev-E0663A?style=for-the-badge&labelColor=5A3424)](https://recipely-kitchen-dash.pages.dev)
&nbsp;
![Phaser 4](https://img.shields.io/badge/Phaser-4.2-5A3424?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-5A3424?style=for-the-badge&logo=typescript&logoColor=FFC93C)
![Size](https://img.shields.io/badge/download-~400%20KB-5A3424?style=for-the-badge)
[![License AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-5A3424?style=for-the-badge)](#license)

<br/>

<img src="docs/screenshots/burners.jpg" alt="The chef on the counter beside a stove burner in flame, with stars on a shelf above" width="860" />

</div>

<br/>

## The game

<table>
<tr>
<td width="33%" valign="top">

**🧺 Cook the recipe**<br/>
Each level is a recipe. The card at the top shows its ingredients; find them all, then jump into the pot at the end.

</td>
<td width="33%" valign="top">

**🔥 Read the kitchen**<br/>
Burners flicker before they flame. Sinks need a tray ride. A pink jelly launches you to a hidden top shelf.

</td>
<td width="33%" valign="top">

**⭐ Earn three hats**<br/>
One hat for cooking, two for every ingredient, three for most of the stars too. Your best is kept.

</td>
</tr>
</table>

<div align="center">
<img src="docs/screenshots/spring.jpg" alt="The chef jumping over the sink between trays, beside a pink jelly spring" width="49%" />
<img src="docs/screenshots/title.jpg" alt="The title screen with the chef waving and two level cards" width="49%" />
</div>

### Levels

| | Level | Recipe | What it teaches |
|:-:|---|---|---|
| 1 | **Morning Pantry** | Margherita | Shelves, a biscuit staircase, timed burners (with a safer shelf route above), the sink on moving trays, a jelly spring to a secret shelf |
| 2 | **Sunset Bakery** | Pancakes | A rhythm of burners, a long sink crossing, a zig-zag shelf climb, a berry only the spring can reach |
| 3 | **Moonlight Diner** | Midnight Omelette | Night kitchen: shelf stairs, the long sink with lifts, a burner corridor under a shelf route, a spring to the cheese, a last climb to the pot |

### Controls

| | Phone | Keyboard |
|---|---|---|
| Run | ◀ ▶ pads, bottom left | ← → or A D |
| Jump | ▲ pad, bottom right. Hold for higher | Space, Z, W or ↑ |
| Pause | ⏸ top right | Esc |

The jump is forgiving on purpose: it still works for a moment after you leave a ledge, and a press
just before landing is remembered.

<br/>

## Made for Recipely

Kitchen Dash runs inside the [Recipely](https://github.com/Recipely-Team/recipely) app, and on the
open web at the link above.

- **Your chef.** The chef is the app's own character, drawn by the same rig the app uses
  (`npm run chef` bundles it from `../recipely`). When the app sends your outfit, the game redraws it.
- **One small message protocol.** The game never calls the app directly. It sends and receives
  **Game Kit v1** messages (`src/systems/game-kit.ts`):

  | Out (game → app) | In (app → game) |
  |---|---|
  | `ready` · `score.submit` · `haptic` · `exit` | `launch` · `pause` · `resume` · `chefChanged` |

  Outside the app the same calls fall back to the browser (`navigator.vibrate`, local best scores).
- **Sharp on every screen.** Layout is written for a 720-pixel-tall view. On a high-density
  phone the canvas renders up to 1.5× larger and each camera zooms to match (`src/systems/view.ts`),
  so the 2× vector art keeps its detail.

<br/>

### Inside the app

The Recipely app lists the game from its server catalogue and opens it full screen in landscape.
A deploy here reaches every installed app on its next open — no app release. Inside the app the
hearts move right to leave room for the app's close button.

## Languages

All 14 Recipely app languages. The game uses the app's language from the launch message, or the browser's outside the app. Every string is a row in `src/i18n.ts` (shared with Catch & Cook); `tests/i18n.test.ts` checks each row has all 14 languages and the same placeholders.

## Run it

```bash
npm install
npm run dev        # local server; open the printed URL
npm test           # level design checks
npm run build      # dist/: one page, one script, the font
```

| Script | What it does |
|---|---|
| `npm run dev` | Vite dev server, reachable from a phone on the same network (`--host`) |
| `npm test` | Every level: a start and a goal, each ingredient once, nothing buried in a wall, every gap jumpable, no wall too tall |
| `npm run typecheck` | Strict TypeScript |
| `npm run build` | Type check, then the production bundle |
| `npm run chef` | Re-bundle the chef drawing after the app's rig changes |

## How it is built

| Area | Where | Notes |
|---|---|---|
| Feel | `src/config.ts` · `src/game/player.ts` | Coyote time, jump buffer, variable jump height, apex hang, faster fall, squash and stretch |
| Levels | `src/levels/` | Written as `LevelBuilder` calls; each section teaches one idea |
| World | `src/game/world.ts` | Tiles shape themselves from their neighbours; one-way shelves; parallax kitchen |
| Art | `src/art/` | All vector, rasterised at 2× when the game boots. No image files |
| Sound | `src/systems/sfx.ts` | Synthesised with Web Audio. No audio files |
| Text | `@fontsource/baloo-2` | The rounded font ships with the game and loads before the first frame |
| Hosting | `public/_headers` | Cloudflare Pages: a strict Content-Security-Policy (everything from this origin), immutable assets |

**Measured** on desktop Chrome: 60 fps with about 635 objects in level 1; 399 KB gzipped,
engine included. Real-phone numbers come next.

<br/>

## License

The code is [AGPL-3.0](LICENSE). The Recipely name, logo and chef character are trademarks of
Recipely and are not covered by the code licence.

<div align="center">
<br/>
<sub>Part of the <a href="https://github.com/Recipely-Team">Recipely Team</a> games · Report a vulnerability privately to <b>recep@recipely.net</b></sub>
</div>
