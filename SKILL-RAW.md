---
name: tactile-glass-raw
description: >
  Hammer & Steel zero-dependency manual for hand-forging Tactile Glass in pure HTML, CSS,
  SVG, and vanilla JavaScript—without any CDN, Tailwind, or framework. Covers all M3 Expressive
  typography/iconography/spacing tokens, real SVG displacement refraction, borderless frost,
  35-shape polygon generation, Tether floating origin-morph sheets, curved 3D peek wheels,
  and calibrated LRA Goldilocks Haptic Soup.
---

# Tactile Glass — Hammer & Steel (Zero-Dependency Raw Skill)

Use this skill when building standalone single-file HTML experiences, zero-dependency widgets,
or custom design systems where you want full raw control without external CDN libraries.

---

## 1. Material 3 Expressive Foundation in Raw CSS

### A. Fonts & Variable Iconography
Load `Roboto Flex` + `Plus Jakarta Sans` + `Material Symbols Rounded` with all 4 variable axes:

```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Roboto+Flex:opsz,wght@8..144,300..800&display=swap" rel="stylesheet" />
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,200..700,0..1,-50..200" rel="stylesheet" />
```

Animate icon state smoothly via `font-variation-settings`:
```css
.sym {
  font-family: "Material Symbols Rounded";
  font-size: 24px;
  line-height: 1;
  font-variation-settings: "FILL" 0, "wght" 400, "GRAD" 0, "opsz" 24;
  transition: font-variation-settings 150ms cubic-bezier(0.2, 0, 0, 1);
}
.active .sym {
  font-variation-settings: "FILL" 1, "wght" 600, "GRAD" 0, "opsz" 24;
}
```

### B. 30-Role Typography Without Layout Shift
Baseline styles (`400` or `500`) and Emphasized styles (`500` or `700`) MUST share identical
`font-size` and `line-height` so toggling emphasis never causes vertical jitter:
- Display L/M/S: `57/64px`, `45/52px`, `36/44px`
- Headline L/M/S: `32/40px`, `28/36px`, `24/32px`
- Title L/M/S: `22/28px`, `16/24px`, `14/20px`
- Body L/M/S: `16/24px`, `14/20px`, `12/16px`
- Label L/M/S: `14/20px`, `12/16px`, `11/16px`

### C. Dual-Category Spring Physics
- **Spatial springs** (position, size, corners): allow gentle overshoot.
- **Effects springs** (color, opacity, icon `FILL`): strictly damped (`ζ = 1.0`, zero bounce).

```css
:root {
  --liquid: cubic-bezier(0.22, 1.08, 0.3, 1);
  --settle: cubic-bezier(0.22, 1, 0.3, 1);
  --fast-effects: 150ms cubic-bezier(0.2, 0, 0, 1);
}
@supports (transition-timing-function: linear(0, 1)) {
  :root {
    --fast-spatial: 290ms linear(0, 0.08, 0.28, 0.56, 0.82, 1.01, 1.11, 1.13, 1.1, 1.05, 1.01, 0.99, 0.99, 1);
    --default-spatial: 410ms linear(0, 0.06, 0.22, 0.44, 0.66, 0.84, 0.96, 1.03, 1.05, 1.04, 1.02, 1.01, 1, 1);
  }
}
```

---

## 2. Hand-Forging Tactile Glass Optics

### A. SVG Liquid Refraction Filter (Place Once in `<body>`)
```html
<svg width="0" height="0" aria-hidden="true" style="position:absolute">
  <defs>
    <filter id="liquid-refract" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.012" numOctaves="2" seed="92" result="noise" />
      <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
      <feDisplacementMap in="SourceGraphic" in2="soft" scale="66" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <filter id="wave-refract" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.004 0.026" numOctaves="2" seed="7" result="noise" />
      <feGaussianBlur in="noise" stdDeviation="1.8" result="soft" />
      <feDisplacementMap in="SourceGraphic" in2="soft" scale="48" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </defs>
</svg>
```

### B. Borderless Frost vs. Refracted vs. Tactile Hybrid
```css
/* 1. Intentional borderless frost */
.frosted {
  position: relative; isolation: isolate;
  background: rgba(28, 31, 43, 0.56); /* Light: rgba(255,255,255,0.62) */
  backdrop-filter: blur(32px) saturate(1.95) brightness(1.04);
  -webkit-backdrop-filter: blur(32px) saturate(1.95) brightness(1.04);
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.32);
  border: 0;
}

/* 2. Real liquid refraction (isolated ::after layer bleeds -4px to prevent edge clipping) */
.refracted {
  position: relative; isolation: isolate; overflow: hidden;
  background: rgba(255, 255, 255, 0.045);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.24);
}
.refracted::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit; z-index: 1; pointer-events: none;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.24), transparent 44%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14);
}
.refracted::after {
  content: ""; position: absolute; inset: -4px; border-radius: inherit; z-index: -1; pointer-events: none;
  backdrop-filter: blur(2px) saturate(1.45);
  -webkit-backdrop-filter: blur(2px) saturate(1.45);
  filter: url(#liquid-refract); -webkit-filter: url(#liquid-refract);
}

/* 3. Tactile Glass (Refraction + Frost Hybrid for legible floating controls & sheets) */
.tactile {
  position: relative; isolation: isolate; overflow: hidden;
  background: rgba(28, 31, 43, 0.56);
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.22);
}
.tactile::after {
  content: ""; position: absolute; inset: -2px; border-radius: inherit; z-index: -1; pointer-events: none;
  backdrop-filter: blur(23px) saturate(1.95);
  -webkit-backdrop-filter: blur(23px) saturate(1.95);
  filter: url(#liquid-refract); -webkit-filter: url(#liquid-refract);
}
.refracted > *, .tactile > * { position: relative; z-index: 2; }

/* 4. Tactile Color: Flat RGB-Spectrum Color for Surfaces, Text & Icons
   Dial --tc-refract live: 0 = pure flat, 1 = balanced default, 2 = vivid liquid. */
.tactile-bg {
  --tc-base: #1e88f5; --tc-a: #00b8ff; --tc-b: #356bf2; --tc-c: #58d5ff; --tc-ink: #ffffff;
  position: relative; isolation: isolate; overflow: hidden;
  background: transparent; color: var(--tc-ink); border: 0; box-shadow: none;
}
.tactile-bg::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit; z-index: -2; pointer-events: none;
  background: var(--tc-base);
}
.tactile-bg::after {
  content: ""; position: absolute; inset: -14px; border-radius: inherit; z-index: -1; pointer-events: none;
  background:
    radial-gradient(circle at 18% 22%, var(--tc-a) 0%, transparent 58%),
    radial-gradient(circle at 84% 78%, var(--tc-b) 0%, transparent 56%),
    radial-gradient(circle at 72% 16%, var(--tc-c) 0%, transparent 52%),
    var(--tc-base);
  opacity: var(--tc-mesh-alpha, 1);
  filter: url(#gl-refract-chroma) blur(var(--tc-blur, 10px)) saturate(var(--tc-sat, 1.42));
}
.tactile-bg > * { position: relative; z-index: 2; }

/* For text & Material Symbol icons (use SVG data-URI from #gl-refract-chroma for exact surface parity) */
.tactile-color {
  --tc-text-base: #1e88f5; --tc-text-a: #00b8ff; --tc-text-b: #356bf2; --tc-text-c: #58d5ff;
  color: transparent; -webkit-text-fill-color: transparent; background-color: var(--tc-text-base);
  background-image: var(--tc-text-img,
    radial-gradient(circle at 18% 22%, var(--tc-text-a) 0%, transparent 62%),
    radial-gradient(circle at 86% 78%, var(--tc-text-b) 0%, transparent 60%),
    radial-gradient(circle at 68% 12%, var(--tc-text-c) 0%, transparent 54%));
  background-size: 100% 100%;
  background-clip: text; -webkit-background-clip: text;
}

/* For rounded borders / rings (masked real SVG refraction, zero double stroke) */
.tactile-border { --tc-border-w: 2px; position: relative; border-color: transparent; }
.tactile-border::before {
  content: ""; position: absolute; inset: 0; padding: var(--tc-border-w); border-radius: inherit;
  background-image: var(--tc-border-img); background-size: 100% 100%;
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude; pointer-events: none;
}

/* For SVG morphing shapes, loaders, and wavy paths: clip/mask a <g filter="url(#gl-refract-chroma)"> color field. */
/* Strict Flat Rule: Never render glossy bevels, heavy drop shadows, 3D tilts, or fake phone frames. */
```

---

## 3. Floating Origin-Morph Bottom Sheet (Viewport-Clamped)

Critical engineering invariants so the floating bottom sheet **never drifts off-screen or leaves blurred compositor residue**:
1. Use `document.documentElement.clientHeight` (`vh`) and `clientWidth` (`vw`), clamping `top = Math.max(14, vh - naturalH - 14)`.
2. Separate `#sheet` (`display: none` when idle, `overflow: hidden`) from `#sheet-scroll` (`max-height: calc(100dvh - 32px); overflow-y: auto`) and disable SVG displacement via `#sheet.morphing::after { filter: none !important; }` while animating.
3. Strip optical glass classes (`tactile`, `refracted`, `frosted`) from cloned origin twin caps and remove glass classes from `#sheet` when `display: none`.
4. Use `html, body { overflow-x: clip; }` (never dual `overflow-x: hidden`) and keep view transitions opacity-only so scrolling and child `backdrop-filter` layers stay smooth.

```js
const frame = (l, t, w, h, r) => ({
  left: `${Math.round(l)}px`, top: `${Math.round(t)}px`,
  width: `${Math.round(w)}px`, height: `${Math.round(h)}px`, borderRadius: `${Math.round(r)}px`
});
const rectOf = (el) => {
  const r = el.getBoundingClientRect();
  return frame(r.left, r.top, Math.max(36, r.width), Math.max(36, r.height), Math.min(r.height / 2, 30));
};

function targetFrame(sheet, maxW = 440, full = false) {
  const vw = document.documentElement.clientWidth || innerWidth;
  const vh = document.documentElement.clientHeight || innerHeight;
  const w = Math.min(vw - 24, maxW);
  const left = (vw - w) / 2;
  if (full) return frame(left, 14, w, vh - 28, 36);
  sheet.style.width = `${w}px`;
  sheet.style.height = "auto";
  const h = Math.max(120, Math.min(sheet.scrollHeight, vh - 32));
  return frame(left, Math.max(14, vh - h - 14), w, h, 36);
}
```

---

## 4. Goldilocks Haptic Soup (Vanilla JS, 20 Lines)

Never emit `< 6ms` pulses (swallowed by motor inertia) or `< 12ms` off-gaps (fuses into a
harsh buzz). Modulate BOTH pulse width (`7–14ms`) and gap width (`14–30ms`) inversely along
the mathematical envelope:

```js
function goldilocksSoup(curveFn, steps = 7) {
  if (!navigator.vibrate) return;
  const pattern = [];
  for (let i = 0; i < steps; i++) {
    const t = (i + 0.5) / steps;
    const amp = Math.max(0.08, Math.min(1, curveFn(t)));
    const on = Math.round(7 + 7 * amp);    // 7..14ms sweet spot
    const off = Math.round(30 - 16 * amp); // 14..30ms decay breathing room
    pattern.push(on);
    if (i < steps - 1) pattern.push(off);
  }
  navigator.vibrate(pattern);
}

// Swoosh up (sheet pouring open)
goldilocksSoup((t) => 0.25 + 0.75 * Math.pow(t, 1.15) * Math.sin(t * Math.PI * 0.88), 7);
```

---

## 5. Reactive Patterns & Safety Contracts (Raw JS)

### A. Sheet Trigger Exclusion (`data-no-sheet`)
Never nest interactive controls inside a `<button>` card that launches a sheet. Wrap cards in `<div role="button">` and guard the click:
```js
if (e.target.closest('[data-no-sheet], button, a, input, [role="slider"], [role="switch"]')) return;
```

### B. Viewport-Clamped Popover / FAB Menu
Always measure `anchor.getBoundingClientRect()` and clamp `left`/`top` inside `[12px, clientWidth - 12px] × [12px, clientHeight - 12px]`, flipping below if space above is insufficient.

### C. Wavy Line Path (M3E Audio Scrubber / Progress)
```js
function wavyPath(width, cy, amp, wavelength, phase) {
  const freq = (Math.PI * 2) / wavelength;
  let d = "";
  for (let x = 0; x <= width; x += 2.5) {
    const taper = Math.min(1, x / 10, (width - x) / 10);
    const y = cy + Math.sin(x * freq - phase) * amp * Math.max(0.25, taper);
    d += x === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}
```
Smoothly damp `amp` toward `0` when paused, leave a `6px` gap before the remaining flat track, and render a terminal `2.2px`-radius accessibility stop dot at track end.

### D. True Spin-to-Morph Polygon Engine
Sample all 35 M3 Expressive shapes to the **exact same vertex count** (e.g. `120` points starting at `-90°`) so interpolating `x/y` with an underdamped spatial spring (`ζ ≈ 0.6`) and rotating `90°` per transition morphs `Clover → Cookie 9 → Soft Burst → Heart` fluidly without snapping.
