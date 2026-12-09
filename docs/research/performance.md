# Performance research — Kitchen Dash (Phaser 4 in a phone WebView)

Researched 2026-11-19 from the official Phaser and WebView docs listed under Sources.

## What the docs say
- **Draw calls are the budget**: keep them to a few hundred at most; textures in **atlases** keep sprites in one batch (≥ 1 px padding between frames to avoid bleeding).
- **Mobile texture units**: `autoMobileTextures` (default on) drops WebGL to 1 texture per batch on iOS/Android — another reason to atlas everything.
- **Text vs BitmapText**: `Text` re-uploads a whole texture on every change; update it sparingly (score, timers) or use `BitmapText`.
- **Filters and DynamicTextures** add draw calls; draw complex static art once into a DynamicTexture and reuse it.
- **Many sprites**: `SpriteGPULayer` keeps members in a static GPU buffer, one draw call, 168 bytes each — for large, mostly static crowds.
- **Shader hitches**: pre-touch shaders at boot (create a throwaway object) rather than on first use.
- **Overdraw**: every full-screen layer costs; avoid stacking full-screen fills (dim layers, backgrounds).
- **Context loss**: Phaser 4 recovers WebGL context automatically when the app is backgrounded.
- **WebView**: the OS can kill the render process (`onRenderProcessGone` / `onContentProcessDidTerminate` in the host); profile Android with `chrome://inspect`, iOS with Safari Web Inspector.

## This game
- Render scale K is capped at **1.5** (`src/systems/view.ts`, was 1.75, which drew more rows than a 3× phone screen has). Measured headless at 844×390, 3× density (CPU renderer, relative numbers): canvas 2726×1260 → 2337×1080, a frame in play 45.3 → 35.3 ms; text and art stay sharp.
- Character textures are canvas textures repainted in place (the app's chef look) — repaint only when the look changes.
- Watch: score/timer `Text` updates every frame, the pause dim layer, and per-level texture generation at boot.

## Sources
- https://phaser.io/tutorials/phaser-4-rendering-concepts
- https://phaser.io/tutorials/phaser-4-shader-guide
- https://phaser.io/news/2026/05/phaser4-spritegpulayer-performance
- https://phaser.io/news/2026/04/phaser-4-renderer-faster-cleaner-and-built-for-modern-games
- https://docs.phaser.io/api-documentation/typedef/types-core
- https://github.com/react-native-webview/react-native-webview/blob/master/docs/Reference.md
- https://developer.chrome.com/docs/devtools/remote-debugging/webviews
