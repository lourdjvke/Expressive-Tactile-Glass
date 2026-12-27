---
name: tactile-glass
description: >
  Complete Material 3 Expressive × iOS Fluidity design system skill using the Tactile Glass
  CDN CSS & JS library. Covers all 30 Baseline/Emphasized typography styles, Material Symbols
  variable axes (FILL, wght, GRAD, opsz), 4dp/8dp spatial scale, surfaceContainerLowest-Highest
  + primaryFixed color roles, 35-shape polygon morphing, Floating Toolbars, FAB Menus, Split
  Buttons, Connected Groups, Borderless Frost, Real SVG Refraction, Tether-style Floating
  Origin-Morph Bottom Sheets, and Goldilocks LRA Haptic Soup.
---

# Tactile Glass — Complete AI Design & Engineering Skill (CDN Edition)

**Tactile Glass** fuses **Google Material 3 Expressive**'s structural rigor (tonal surface
ladders, 30-style type scale, variable-axis Material Symbols, 10-step corner radii, polygon
shape morphing, and dual-category spring physics) with **iOS-caliber fluidity** (borderless
intentional frost, real pixel-bending SVG liquid refraction, universal origin-morph sheets,
and calibrated Haptic Soup).

It is **never** a gimmick phone mockup or cheap glassmorphism with `1px solid` sticker
borders. Every surface, type role, icon axis, spring curve, and haptic pulse works as one
unified physical material.

---

## 1. Drop-In CDN Setup

Load Google Fonts (`Roboto Flex`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Material Symbols Rounded`
with all 4 variable axes) plus production `cdn.getmach.cloud` CDN links (or local bundle files):

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Roboto+Flex:opsz,wght@8..144,300..800&display=swap" rel="stylesheet" />
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,200..700,0..1,-50..200" rel="stylesheet" />
  
  <!-- Production CDN -->
  <link rel="stylesheet" href="https://cdn.getmach.cloud/tactile-glass.css" />
</head>
<body class="gl-surface">
  <!-- App UI -->
  <script src="https://cdn.getmach.cloud/tactile-glass.js"></script>
</body>
</html>
```

*(Offline / Self-Hosted: You can also download the complete `tactile-glass-core.zip` bundle and reference `/tactile-glass/tactile-glass.css` and `/tactile-glass/tactile-glass.js`).*

> `tactile-glass.js` automatically injects `#gl-svg-filters` (`gl-refract-soft`, `gl-refract-liquid`,
> `gl-refract-strong`, `gl-refract-wave`, `gl-refract-prism`, `gl-refract-chroma`,
> `gl-refract-color-lens`) and M3 polygon `<clipPath>` definitions (`gl-clip-clover`,
> `gl-clip-cookie`, `gl-clip-burst`) into `<body>` on load.

---

## 2. Material 3 Expressive Typography (30 Styles) & Iconography

### 30 Type Styles (Zero Layout Shift on Emphasis)
Every baseline style (`gl-type-display-l` … `gl-type-label-s`) has an **emphasized**
twin (`-em` suffix) with **identical font-size and line-height**, stepping only weight
(`400 → 500`, `500 → 700`) so active tabs, hero metrics, or selected states gain energy
without causing layout reflow.

- **Display:** `gl-type-display-l` (57/64px), `-m` (45/52px), `-s` (36/44px) + `-em`
- **Headline:** `gl-type-headline-l` (32/40px), `-m` (28/36px), `-s` (24/32px) + `-em`
- **Title:** `gl-type-title-l` (22/28px), `-m` (16/24px), `-s` (14/20px) + `-em`
- **Body:** `gl-type-body-l` (16/24px), `-m` (14/20px), `-s` (12/16px) + `-em`
- **Label:** `gl-type-label-l` (14/20px), `-m` (12/16px), `-s` (11/16px) + `-em`

### Material Symbols Variable Axes (`.gl-icon`)
- Default: `FILL 0, wght 400, GRAD 0, opsz 24`
- Active / Selected: add `.gl-icon-fill` (`FILL 1, wght 500`) — animates smoothly on selection
- Dark-mode optical glare reduction: `.gl-icon-dark-low` (`GRAD -25`)
- High emphasis: `.gl-icon-emph` (`FILL 1, wght 600, GRAD 200`)
- Optical sizes: `.gl-icon-sm` (`20px`), default (`24px`), `.gl-icon-lg` (`40px`), `.gl-icon-xl` (`48px`)

---

## 3. Optical Glass Ladder & When to Use Each Material

| Class | Optical Formula | Ideal Usage |
| :--- | :--- | :--- |
| `.gl-tactile` | Borderless blur (`23px` effective) + `1.95–2.15×` saturation + real SVG liquid edge refraction + soft Fresnel top kiss | Floating bottom sheets, hero control cards, active toasts |
| `.gl-frosted` | Borderless `blur(32px) saturate(1.95)` + subtle vertical ambient shadow | Floating dual-pill nav bars, floating toolbars, quick overlays |
| `.gl-refracted` | Minimal tint (`5%`) + full `feDisplacementMap` distortion + specular rim | Wave panels, optical lenses, glass dividers, photo reveals |
| `.tactile-bg-[#hex]` | Transparent host + crisp SVG refracted-glass data-URI (`--tc-bg-img`, `cover`, zero `blur(10px)` mud): skewed glass planes, fluted ribs, caustic ribbons, and RGB split (`36/20/5 × level`). Presets: `.tactile-bg-blue`, `-blue-vivid`, `-green`, `-violet`, `-coral`, `-crimson` | Flat refracted-glass Tactile Color surfaces, bubbles, primary pills |
| `.tactile-color-[#hex]` | Same crisp refracted-glass SVG data-URI clipped via `background-clip: text` for razor-sharp text & Material Symbol ligature icons | Hero display words, active icons, links, stickers |
| `.tactile-border-[#hex]` | Same crisp refracted-glass SVG data-URI masked via `mask-composite: exclude` with `--tc-border-w` | Outlined pills, focus rings, cards, input frames |
| `.gl-flat-frost` | Borderless flat frosted surface (`blur(28px) saturate(1.85)`, `border: 0`, `box-shadow: none`) | Floating app headers, composer docks, minimal glass overlays |
| `.gl-solid` | Pure M3 tonal surface (`--gl-surface-container-high`) with zero backdrop blur | High-density lists, forms, flat native accessibility mode |
| `.gl-wave` | Masked vertical band of `#gl-refract-wave` anisotropic ripples | Dissolving photography or color artwork organically |

**Golden Rules of Tactile Glass:**
1. **Strictly Flat 2D — Zero 3D, Zero Gloss, Zero Fake Device Frames.** Never add glossy plastic gradients, specular bevels (`inset 0 1px 0`), heavy drop shadows, tilted/bouncing gimmicks, or fake phone bezels/status bars/punch-holes. Ship real full-viewport (`100dvh`) UI.
2. **Cut tag clutter.** Prefer crisp iconography, generous whitespace, auto-morphing shapes, and restrained exaggerated tall display type (`Big Shoulders Display`) for a few focal moments over pill badges and checklists.
3. **Never put `1px solid` sticker borders around `.gl-frosted`, `.gl-flat-frost`, or `.tactile-bg-*`.** Intentional frost relies on saturation boost (`1.85–2.15×`) and tonal luminance separation.
4. **Dial Tactile Color refraction live.** Adjust `--tc-refract` or call `TactileGlass.setTactileRefraction(0..2)` to tune between calm flat color (`0`), balanced default (`1`), and liquid dispersion (`2`). Keep `.tactile-bg-*` host `background: transparent` so the `::after` refraction field stays visible.

---

## 4. Universal Scale & M3 Expressive Component Classes

- **Spacing (4dp/8dp grid):** `gl-p-1..8`, `gl-px-2/4/6`, `gl-py-2/4/6`, `gl-gap-1..8`, `gl-safe-top`, `gl-safe-bottom`
- **Tonal Surfaces & Fixed Roles:** `gl-surface`, `gl-bg-lowest`, `gl-bg-low`, `gl-bg-container`, `gl-bg-high`, `gl-bg-highest`, `gl-bg-primary`, `gl-bg-primary-fixed`, `gl-bg-tonal`
- **10 Corner Tokens:** `gl-shape-none` (0) → `xs` (4) → `sm` (8) → `md` (12) → `lg` (16) → `lg-inc` (20) → `xl` (28) → `xl-inc` (32) → `2xl` (48) → `full` (9999)
- **Polygon Clip Masks:** `gl-clip-circle`, `gl-clip-diamond`, `gl-clip-squircle`, `gl-clip-arch`, `gl-clip-clover`, `gl-clip-cookie`, `gl-clip-burst`
- **5 Expressive Button Heights:** `.gl-btn-xs` (32px), `.gl-btn-sm` (40px), `.gl-btn-md` (56px), `.gl-btn-lg` (96px), `.gl-btn-xl` (136px)
- **M3 Expressive Interactive Assemblies:** `.gl-btn-group`, `.gl-split-btn`, `.gl-toolbar-float`, `.gl-fab` (`.gl-fab-md`, `.gl-fab-lg`), `.gl-fab-menu`, `.gl-carousel`, `.gl-nav-dock` + `.gl-nav-pill`, `.gl-switch`, `.gl-loader`

---

## 5. Floating Origin-Morph Bottom Sheet Convention (Tether Physics)

Every modal sheet or contextual panel **pours directly out of the tapped origin element** and
floats cleanly `14px` above the bottom edge (strictly clamped within `[14px, 100dvh - 14px]`):

1. Measure `source.getBoundingClientRect()` (snapshotting `originRect` in case a menu closes) and the sheet's resting frame centered horizontally.
2. Clone `source` into a fixed **twin cap** above the sheet (with `backdrop-filter: none`),
   fade it out over `90ms` on open, and fade it back in over the final `120ms` on close, cleaning up deterministically.
3. Disable CSS transitions and SVG displacement (`#gl-sheet.morphing::after { filter: none !important }`) during WAAPI geometry animation so nothing leaves blurred compositor residue.
4. Separate `#gl-sheet` (`display: none` / unmounted when closed, `overflow: hidden`) from `#gl-sheet-scroll` (`max-height: calc(100dvh - 32px); overflow-y: auto`) and keep root overflow at `overflow-x: clip`.
5. Support grab-handle tap/swipe-up to expand full-height and swipe-down to fold back to origin.

```js
TactileGlass.sheet.open(triggerBtn, `<h3 class="gl-type-headline-s-em">Layer optics</h3>...`, {
  surface: "tactile", // "tactile" | "frosted" | "refracted" | "solid"
  grab: true,
});
```

### Sheet Trigger Exclusion Contract (Mandatory)
Whenever a card launches a bottom sheet on tap, **never nest `<button>` inside `<button>`**, and **always guard** the card click handler so tapping bookmark/save icons, play buttons, or wavy scrubbers executes *only* the inner action:
```js
cardEl.addEventListener("click", (e) => {
  if (TactileGlass.shouldIgnoreSheetTrigger(e.target)) return;
  TactileGlass.sheet.open(cardEl, sheetHtml);
});
```
Mark custom inner interactive widgets with `data-no-sheet="true"`.

### Mobile-First Expressive Conventions
- **35-Shape Spin-to-Morph & Masking:** Sample shapes to a consistent vertex count so `Clover 4 → Cookie 9 → Soft Burst → Heart → Arch` interpolate smoothly with spatial spring overshoot (`ζ = 0.6`) and a `90°` spin pulse. Use the official M3E `LoadingIndicator` sequence: `SoftBurst → Cookie9 → Pentagon → Pill → Sunny → Cookie4 → Oval`.
- **Wavy Progress & Expressive `<input type="range">` Twist:** Animate wave phase while playing (`amplitude: 3–4px`, `wavelength: 28–34px`, `gapSize: 6px`, terminal stop dot), then smoothly damp amplitude flat when paused. Pair native `<input type="range">` with `data-gl-thumb="line|clover4|cookie9|softBurst|diamond|sunny|heart|morph"` (auto-enhanced via `TactileGlass.enhanceRange()`) so dragging or playing spin-morphs the refracted-glass shape handle across a set of M3E contours. Use `.gl-progress` on native `<progress>`.
- **Reactive Neighbor-Squeezing Button Groups:** Pressing an item widens it (`flex-grow` spring) and rounds its inner corners while immediately squeezing neighboring buttons narrower inside the container width.
- **Viewport-Clamped Floating Menus:** Portal FAB menus, Split dropdowns, and Long-Press menus to `body` and clamp with `TactileGlass.clampMenu(anchor, menu)` so they never clip outside phone bounds.
- **Empty States:** Frame a large `Material Symbols Rounded` icon (`opsz: 48`) inside a softly cycling tonal morphing polygon with one clear primary action.
- **Short Left/Right Floating Glass Pills + Long-Press Easter Eggs:** Pair compact frosted/refracted thumb pills with a safe `420ms` long-press timer that suppresses the follow-up click and reveals a clamped contextual quick menu.

---

## 6. Calibrated "Goldilocks" Haptic Soup API

Standard single `navigator.vibrate(10)` buzzes feel dry; micro-pulses `< 5ms` vanish into
motor inertia; gaps `< 10ms` fuse into a jackhammer buzz. **Goldilocks Haptic Soup** keeps
every pulse between `7–15ms` and spaces pulses with `14–34ms` decay gaps along smooth envelopes:

```js
TactileHaptics.profile = "balanced"; // "gentle" | "balanced" | "crisp"
TactileHaptics.play("swooshUp");     // Sheet opening from origin
TactileHaptics.play("swooshDown");   // Sheet folding back to origin
TactileHaptics.play("swoop");        // Carousel / swipe gesture
TactileHaptics.play("detent");       // Wheel / slider magnetic stop
TactileHaptics.play("toggleOn");     // Elastic switch latching
TactileHaptics.play("rubberBand");   // Overscroll rebound
TactileHaptics.scrub(0.6);           // Continuous drag/scroll velocity tick
```

---

## Reference Manuals in `references/`
- `references/typography-and-icons.md` — Complete 30-style M3E type table & Material Symbols axes
- `references/tokens-and-motion.md` — Spring damping/stiffness matrix, 4dp/8dp grid, 35 shapes
- `references/optical-glass.md` — Borderless frost, Fresnel rim, SVG normal displacement & wave bands
- `references/haptic-soup.md` — LRA inertia floor, Goldilocks PWM spacing, acoustic modeling
- `references/components-and-patterns.md` — Toolbars, FAB menus, split buttons, dual-pill nav & sheets
