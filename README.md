# Expressive Tactile Glass

> **Google Material 3 Expressive × Flat Optical Glass**  
> Complete design system, production CDN stylesheet & runtime, Goldilocks LRA haptic synthesizer, 35-shape spin-morph engine, and AI skill documentation.

---

## What is Tactile Glass?

**Tactile Glass** is a flat, motion-first UI design language that takes the complete structural foundation of **Google Material 3 Expressive**—its tonal surface ladder, 30-style typography scale (Baseline + Emphasized with zero layout shift), variable-axis Material Symbols, 10-step corner scale, 35 spin-morphing polygons, reactive neighbor-squeezing controls, wavy progress indicators, and dual-category spring physics—and fuses it with **real optical glass and calibrated touch feel**.

It is **not** glossy 3D glassmorphism, fake phone frames, or sticker-bordered translucent cards:

- **Strictly Flat 2D:** Zero 3D bevels, zero plastic gloss, zero heavy drop shadows, and zero fake device bezels. Depth comes from tonal separation, saturation-boosted borderless frost (`blur` + `saturate(1.85–2.15)`), and real SVG pixel-displacement refraction.
- **Crisp Refracted Tactile Color (Not Gradients):** Unlike smooth linear/radial gradients, every surface (`.tactile-bg-[#hex]`), text & Material Symbol icon (`.tactile-color-[#hex]`), rounded border (`.tactile-border-[#hex]`), morphing shape, loader, empty state, wavy progress bar, and slider thumb renders **skewed glass planes, fluted optical ribs, curved caustic filaments, and RGB dispersion fringes** through anisotropic `feDisplacementMap` with ultra-low post-blur (`0.35–0.84px`). Dial refraction live from calm flat color (`0.00`) through balanced glass (`1.00`) to liquid prism (`2.00`).
- **Expressive Progress Bars & `<input type="range">` Twist:** Standard Material 3 Expressive wavy progress bars and native HTML `<input type="range">` sliders can keep the classic `"line"` handle, swap to any M3E shape (`clover4`, `cookie9`, `softBurst`, `diamond`, `sunny`, `heart`), or use `data-gl-thumb="morph"` to **spin-morph across a shape set** as you drag.
- **Motion That Connects Origin to Destination:** Floating bottom sheets pour directly out of the tapped element using spring physics and stay clamped strictly inside the viewport with zero blurred compositor residue.
- **Goldilocks Haptics:** Multi-pulse LRA vibration curves tuned between `7–14ms` pulse widths and `14–30ms` decay gaps so taps feel physical without disappearing or rattling.

---

## Quick Start via Production CDN

Drop into any HTML `<head>` and `<body>`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>Tactile Glass Experience</title>

  <!-- Typography: Roboto Flex + Plus Jakarta Sans + Material Symbols Rounded -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Roboto+Flex:opsz,wght@8..144,300..800&display=swap" rel="stylesheet" />
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,200..700,0..1,-50..200" rel="stylesheet" />

  <!-- Production CDN Stylesheet -->
  <link rel="stylesheet" href="https://cdn.getmach.cloud/tactile-glass.css" />
</head>
<body class="gl-surface">

  <!-- Interactive Content -->
  <main class="gl-px-4 gl-py-6">
    <button class="gl-btn-md gl-tactile gl-shape-full" id="launchBtn">
      <span class="gl-icon">auto_awesome</span>
      <span>Launch Origin Sheet</span>
    </button>
  </main>

  <!-- Production CDN Runtime -->
  <script src="https://cdn.getmach.cloud/tactile-glass.js"></script>
  <script>
    document.getElementById("launchBtn").addEventListener("click", (e) => {
      TactileGlass.sheet.open(e.currentTarget, `
        <h3 class="gl-type-title-l-em">Tactile Glass Sheet</h3>
        <p class="gl-type-body-m" style="color:var(--gl-muted);margin-top:6px">
          Poured cleanly from origin button with zero compositor residue.
        </p>
      `, { surface: "tactile", grab: true });
    });
  </script>
</body>
</html>
```

*(Local fallback: Replace `https://cdn.getmach.cloud/` with `./tactile-glass.css` and `./tactile-glass.js` included in this bundle).*

---

## 2. Bundle Directory Structure

```
tactile-glass/
├── README.md                           # This quick start & API guide
├── tactile-glass.css                   # Full M3E CSS (30 type styles, 10 radii, optics)
├── tactile-glass.js                    # Zero-dependency runtime & Tether sheet engine
├── tactile-glass.d.ts                  # TypeScript definitions for TactileGlass & TactileHaptics
├── tactile-glass-experience.html       # Standalone interactive showcase demo
└── skill/
    ├── SKILL.md                        # Complete AI prompt skill (CDN Edition)
    ├── SKILL-RAW.md                    # Zero-dependency manual implementation guide
    └── references/
        ├── components-and-patterns.md  # Floating toolbars, FAB menus, split buttons, sheets
        ├── haptic-soup.md              # Goldilocks PWM curves, LRA floor & acoustic preview
        ├── optical-glass.md            # Borderless frost, SVG refraction, GPU safety
        ├── tokens-and-motion.md        # 35-shape catalog, spring physics, color roles
        └── typography-and-icons.md     # 30-role type ladder & variable icon axes
```

---

## 3. Core Architectural Pillars

1. **35-Shape Spin-to-Morph Engine:**  
   All shapes normalized to 120 aligned vertices starting at `-90°`. Morph smoothly between any two shapes (e.g. `clover4 → cookie9`) with an underdamped spatial spring (`ζ ≈ 0.6`) and `90°` spin.
2. **Dynamic Wavy Progress & Audio Scrubbers:**  
   Continuous undulating sine wave while active, smoothly damping flat to 0 amplitude when paused, featuring a 6px gap and terminal stop dot.
3. **Floating Origin-Morph Bottom Sheet:**  
   Pours directly from tapped trigger element, holds twin cap above morph, clamped inside `[14px, 100dvh - 14px]` with zero blurry GPU residue.
4. **Sheet Trigger Exclusion (`data-no-sheet`):**  
   Buttons, links, and bookmark icons inside cards never inadvertently trigger the card's bottom sheet.
5. **Clamped Popover & Menus:**  
   Floating menus always stay strictly within `[12px, vw - 12px] × [12px, vh - 12px]` with automatic vertical flipping.
6. **Goldilocks LRA Haptic Soup:**  
   Modulates both pulse width (7–14ms) and decay gaps (14–30ms) along mathematical curves, avoiding dry clicks and harsh rattles.
7. **Crisp Refracted Tactile Color (Surfaces, Text, Icons, Borders, Shapes & Waves):**  
   Structured caustic ribbons + fluted ribs + skewed planes run through anisotropic RGB-split displacement (`#gl-refract-chroma`, `36 / 20 / 5 × level`, low `0.35–0.84px` post-blur): `.tactile-bg-[#1e88f5]` for surfaces, `.tactile-color-[#f20000]` for razor-sharp text & Material Symbol icons, `.tactile-border-[#7c3aed]` for masked rounded borders, and `<image>` inside `<clipPath>` / `<mask>` for morphing shapes, empty states, loaders, wavy progress bars, and sliders. Dial live with `--tc-refract` or `TactileGlass.setTactileRefraction(0..2)`.
8. **Expressive `<input type="range">` & `<progress>` Twist:**  
   Add `data-gl-thumb="morph"` (or `clover4`, `cookie9`, `softBurst`, `diamond`, `sunny`, `heart`, `line`) and `data-gl-color="#1e88f5"` to any native `<input type="range">` — or call `TactileGlass.enhanceRange(el, { thumb: "morph", hex: "#1e88f5" })` — to keep native keyboard/touch/accessibility while rendering a wavy refracted track and spin-morphing shape handle. Use `.gl-progress` on native `<progress>` elements for crisp refracted glass fills.


---

## 4. License
Apache License 2.0. Free for commercial and personal applications.
