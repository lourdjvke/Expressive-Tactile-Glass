# Optical Glass Engineering Guide

How to balance beauty, optical realism, readability, and mobile GPU performance across
`gl-frosted`, `gl-refracted`, `gl-tactile`, and `gl-wave`.

## 1. Why Cheap Glass Fails

1. **Gray Mud:** `backdrop-filter: blur(20px)` without `saturate()` drains vibrancy from
   colorful backgrounds and produces dull fog. Always pair blur with `saturate(1.9–2.2)`.
2. **Sticker Borders:** Hard `1px solid rgba(255,255,255,0.4)` outlines make elements look
   like laminated plastic badges. Use borderless luminance + soft ambient shadow.
3. **Warped Typography:** Placing `filter: url(#refract)` directly on a container distorts its
   own child text. Always place distortion on an isolated `::after` pseudo-element at `z-index: -1`.

## 2. SVG Refraction Parameter Tuning

| Parameter | Visual Effect | Safe Range |
| :--- | :--- | :--- |
| `baseFrequency` (x, y) | Spatial size of liquid ripples. Lower = broad calm lenses. Higher = wavy ripples. | `0.004` to `0.028` |
| `numOctaves` | Surface micro-detail. Keep at `2` for silky optics and fast mobile GPU frame times. | `1` to `3` |
| `stdDeviation` (blur) | Smooths noise before displacement so bends stay glassy instead of jagged. | `1.5` to `3.0` |
| `scale` | Optical bend strength (pixel displacement offset). | `24` (subtle) to `105` (liquid) |

## 3. Anisotropic Wave Bands

Use unequal X and Y frequencies (`baseFrequency="0.004 0.028"`) to create horizontal
ribbons reminiscent of ribbed architectural glass. Pair with a vertical CSS `mask-image`
to gracefully dissolve artwork into refracted light instead of a flat linear gradient fade.

## 4. Browser, Compositor & Scroll Safety Rules (Critical)

- **Never leave fixed optical blur layers hidden with `visibility: hidden`:** Chromium Blink can retain stale GPU compositor rectangles for `position: fixed` elements carrying `backdrop-filter` + `filter: url(#feDisplacementMap)`. Always set `display: none` (or unmount the node in React) when idle and strip glass classes on close.
- **Separate the morphing optical shell from the scroll container:** Never put both `overflow: hidden` (needed by `::after` optical refraction) and `overflow-y: auto` on the same element. Wrap content inside `.gl-sheet-scroll` (`max-height: calc(100dvh - 32px); overflow-y: auto;`) inside `.gl-sheet`.
- **Pause SVG displacement mid-morph:** Apply `.gl-sheet.morphing::after { filter: none !important; }` while animating `left/top/width/height` via WAAPI so the GPU compositor drops zero stale quads.
- **Use `overflow-x: clip`, never `overflow-x: hidden` on both `html` and `body`:** Dual `overflow-x: hidden` creates competing scroll roots that break `position: sticky` headers and degrade wheel/touch scrolling.
- **Keep view transitions opacity-only:** Never animate ancestor `filter: blur()` or `transform: scale()` over descendants that use `backdrop-filter`, or glass cards will flash/tear during page switches.
- **Low-power toggle:** Offer a `.gl-solid` flat tonal mode that swaps optical glass off while keeping every M3 Expressive spring curve, shape token, and origin-morph animation intact.

## 5. Tactile Color (Crisp Refracted Colored Glass — Not Gradients)

**Tactile Color** keeps the host strictly flat (zero bevels, zero gloss, zero drop shadows) and avoids the common mistake of blurry radial gradients (`blur(10px)` destroys refraction!). Instead, it feeds **structured tilted glass planes, fluted optical ribs, and curved caustic light filaments** into an anisotropic `#gl-refract-chroma` RGB-split displacement (`baseFrequency="0.016 0.032"`, `scale = 36 / 20 / 5 × level`, ultra-low post-blur `0.35–0.84px`) across **surfaces, text, Material Symbol icons, borders, morphing shapes, loaders, empty states, wavy progress bars, and sliders**:

1. **Arbitrary Class Syntax (zero-config via JS observer + CSS):**
   - Surfaces / bubbles / pills: `class="tactile-bg-[#1e88f5]"` (sets `--tc-bg-img` with `background-size: cover`, `filter: none`)
   - Text & Material Symbol icons: `class="tactile-color-[#f20000]"` (alias `.tactile-text-[#f20000]`) — same crisp SVG data-URI clipped to glyphs so edges stay 100% razor sharp
   - Rounded borders / outlines: `class="tactile-border-[#7c3aed]"` — same crisp SVG data-URI masked via `mask-composite: exclude`
2. **SVG Morphing Shapes, Empty States, Loaders, Wavy Lines & Sliders:**
   - Render `TactileGlass.buildTactileRawDataUri(hex, level)` inside `<image preserveAspectRatio="xMidYMid slice">` clipped by `<clipPath>` (shapes/loaders/thumbs) or `<mask>` (wavy linear & circular progress strokes + stop dot). Fast 60fps with 1:1 optical parity.
3. **Expressive `<input type="range">` & `<progress>`:**
   - Add `data-gl-thumb="morph"` (or `line`, `clover4`, `cookie9`, `softBurst`, `diamond`, `sunny`, `heart`) and `data-gl-color="#1e88f5"` on any native `<input type="range">`, or call `TactileGlass.enhanceRange(el, opts)`. Add `.gl-progress` on native `<progress>`.
4. **Presets (light + dark aware):**
   - Backgrounds: `.tactile-bg-blue`, `.tactile-bg-blue-vivid`, `.tactile-bg-green`, `.tactile-bg-violet`, `.tactile-bg-coral`, `.tactile-bg-crimson`
   - Text & Icons: `.tactile-color-blue`, `.tactile-color-green`, `.tactile-color-violet`, `.tactile-color-coral`, `.tactile-color-crimson`, `.tactile-color-primary`
   - Borders: `.tactile-border-blue`, `.tactile-border-green`, `.tactile-border-violet`, `.tactile-border-coral`, `.tactile-border-crimson`, `.tactile-border-primary`
5. **Live Refraction Dial:** Set `--tc-refract` (`0..2`) or call `TactileGlass.setTactileRefraction(level)` to regenerate crisp SVG data-URIs and broadcast `"tactile-refraction-change"`.
6. **Borderless Flat Frost (`.gl-flat-frost`):** `blur(28px) saturate(1.85)` with `border: 0` and `box-shadow: none` for floating headers and composer docks.
6. **Strict Flat 2D / Clean Showcase Rule:** Zero fake phone bezels, zero glossy 3D bevels, minimal tags/pills, auto-morphing expressive shapes, and tall condensed display typography only on select focal anchors.

