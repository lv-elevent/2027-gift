# Modularization Report

Split single-file `index.html` (4,738 lines, 293,504 bytes) into plain, zero-dependency, global-script modules under `src/` with a Node build script that packs back to a **byte-for-byte identical** `dist/index.html`. No gameplay, visual, copy, or character changes were made. Nothing was deployed.

## File List & Line Counts

| File | Lines | Bytes | Role |
|---|---:|---:|---|
| `src/template.html` | 114 | 61,873 | HTML skeleton + embedded hero data URIs + build placeholders |
| `src/head-fallback.js` | 16 | 1,268 | `<head>` `window.__heroErr` inline fallback handler |
| `src/style.css` | 52 | 26,060 | Full extracted stylesheet (minified verbatim from source) |
| `src/config.js` | 34 | 3,741 | `CONFIG` object + `#c=<base64url>` share-link override hook |
| `src/core.js` | 28 | 2,863 | DOM/math/color helpers, `DPR`, `finishMode`, dex & glitter helpers |
| `src/audio.js` | 69 | 5,107 | `AudioFX` Web Audio synth, music loop, crackle/steam |
| `src/chars.js` | 580 | 23,973 | Bead sprite cache, `drawBead`, hero fallback/load/tint/render, `photoToBeads` |
| `src/ui.js` | 332 | 15,731 | Canvas refs, global state, query params, `layout`, heat/bubbles/hint/iron/finish UI |
| `src/opening.js` | 1,162 | 52,036 | Layer cache, Act 1 props/paper/title/render, place/iron/tear/alive flow, scene transitions |
| `src/photo.js` | 307 | 13,721 | Photo bead card (`#module2`), melt/reveal, save card, card flip |
| `src/map.js` | 1,337 | 56,021 | Island geometry, map layers, routing graph, walking, charms, rope/jar, map draw/input |
| `src/finale.js` | 182 | 9,497 | Fireworks, glow canvas, `drawFinale`, `makeBlankCard` |
| `src/input.js` | 253 | 10,950 | `stagePos`, pointer listeners, `applyHeatAt`, `moveIronTo`, `animateIronPath` |
| `src/qa.js` | 167 | 6,929 | `runAuto`, `runQA`, `qaCharms`, `qaWalkTo` |
| `src/boot.js` | 102 | 3,737 | Thumb builder, photo loader queue, `preload`, resize, startup |
| `build.mjs` | 69 | 2,339 | Zero-dependency Node packer (`src/` -> `dist/index.html`, plus `dev.html`) |
| `dev.html` | 125 | 62,330 | Dev entry loading `src/*` directly via plain `<link>`/`<script>` (works over `file://`) |
| `dist/index.html` | 4,738 | 293,504 | Built single-file deployable output |
| `index.html` | 4,738 | 293,504 | Original base file (untouched) |

## Build Commands

- Build `dist/index.html` (and create `dev.html` if missing):
  ```bash
  node build.mjs
  ```
- Regenerate `dev.html` as well:
  ```bash
  node build.mjs --dev
  ```

`dev.html` sits at the project root so relative `assets/...` paths match `index.html` and `dist/index.html` directly, and uses plain `<script src="src/...">` tags with no ES module CORS issues under `file://`.

## Verification

1. **Byte-for-byte equivalence**
   - `index.html`: `293504` bytes, SHA-256 `452f1ee55bd04a85a4416f9bad9f1813a31b22991e4fbb5da3c2662b568c77e9`
   - `dist/index.html`: `293504` bytes, SHA-256 `452f1ee55bd04a85a4416f9bad9f1813a31b22991e4fbb5da3c2662b568c77e9`
   - Exact match: **true**
2. **Syntax check**
   - `node --check` passed on all 13 `src/*.js` files and `build.mjs` (0 failures).
3. **Headless Chrome screenshots (`390x844`, `device_scale_factor=2`, `file://`)**
   - Tested `index.html`, `dist/index.html`, and `dev.html` for `opening` (default), `map` (`?qa=map`), and `finale` (`?qa=finale`).
   - All 3 targets produced identical DOM state, plaque text, hints, and `heroGirlLoaded`/`heroBoyLoaded: true`.
   - Zero `pageerror` exceptions on any target or scene.
   - `dist-opening.png`, `dist-map.png`, and `dist-finale.png` visually inspected and match expected rendering.
4. **Auto-flow sanity (`dist/index.html?auto=1`)**
   - Progressed cleanly through `place (0 -> 1 -> 2 -> 3) -> paper -> iron -> tear -> tearing -> alive` with `pageerrors: []`.

## Remaining Flaws / Notes

- **External `assets/` absent in this folder**: Photos, map raster, full-size character sprites, and `assets/maker-v1229z.js` are not present locally in `2027-modular/`. In `file://` verification, embedded hero data URIs render fine, while `map` displays `地图正在熨平…` and expected `ERR_FILE_NOT_FOUND` errors are logged for `assets/*`. This is identical between `index.html`, `dist/index.html`, and `dev.html`.
- **Console message on `finale` without user gesture**: Chrome logs `Blocked call to navigator.vibrate because user hasn't tapped on the frame` on `?qa=finale` across all 3 targets (pre-existing behavior, harmless).
- **CSS & JS remain compact/minified in places**: To guarantee a zero-risk, byte-for-byte equivalent split, existing single-line CSS (`src/style.css`) and dense JS formatting were preserved as-is rather than reformatted. Prettier/formatting can be done safely in a separate PR if desired.
- **Shared global scope**: Because modules intentionally avoid ES module imports (to keep `file://` compatibility and zero bundler complexity), load order in `build.mjs` and `dev.html` must stay synchronized. Running `node build.mjs --dev` updates both from the single `MODULES` list in `build.mjs`.
- **Large scene modules**: `src/opening.js` (1,162 lines) and `src/map.js` (1,337 lines) are still fairly large; they can be subdivided later (e.g., `map-geo.js`, `map-draw.js`) if contributors want smaller files.
