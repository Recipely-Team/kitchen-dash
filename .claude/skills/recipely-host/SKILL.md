---
name: recipely-host
description: How Kitchen Dash runs inside the Recipely app — Game Kit v1, the launch fragment (token, guest id), the app's close-button room, orientation from the games catalogue, Cloudflare Pages deploy, and the catalogue row. Use when touching GameKit, the top-left HUD, launch/token code, deploying, or listing the game.
---

# Running inside Recipely

- **Hosting**: Cloudflare Pages project `recipely-kitchen-dash` (`npx vite build && npx wrangler pages deploy dist --project-name recipely-kitchen-dash --branch main`). Installed apps get it on the next open — no app release. Keep `public/_headers` (CSP, `frame-ancestors` = Recipely hosts).
- **Catalogue**: the Recipely backend's `game_catalog` row (id `kitchen-dash`, orientation **landscape**, names/blurbs in 14 languages). Change it in the admin panel (System → Game Catalog Entry) or a backend migration — never in the app.
- **Game Kit v1** (`src/systems/game-kit.ts`): `{kit:1,id,type,payload}`; send `ready` when the menu is up (the app gives up after 20 s); handle `launch` (locale, chef look, settings) and `pause`; `haptic` for feedback.
- **Launch fragment**: `#t=<10-min game token>&g=<device guest id>`; token `aud = kitchen-dash`, `sub` = pairwise player id; keys at `https://api.recipely.net/.well-known/jwks.json`.
- **Close button room**: when `GameKit.isHosted()`, the top-left HUD starts `HOST_CLOSE_ROOM` (64) units in (`src/scenes/hud-scene.ts`). New top-left HUD must respect it.
