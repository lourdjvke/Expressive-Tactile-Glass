# Tokens, Shapes & Motion Physics

Complete reference table for Material 3 Expressive tokens mapped to Tactile Glass CSS custom properties.

## 1. Spring Physics Matrix

| M3 Expressive Token | Damping Ratio ($\zeta$) | Stiffness ($k$) | CSS Variable | Overshoot |
| :--- | :---: | :---: | :--- | :---: |
| Fast Spatial | `0.6` | `800` | `--gl-fast-spatial` | ~13% |
| Default Spatial | `0.8` | `380` | `--gl-default-spatial` | ~5% |
| Slow Spatial | `0.8` | `200` | `--gl-slow-spatial` | ~3% |
| Fast Effects | `1.0` | `3800` | `--gl-fast-effects` | 0% |
| Default Effects | `1.0` | `1600` | `--gl-default-effects` | 0% |
| Slow Effects | `1.0` | `800` | `--gl-slow-effects` | 0% |

## 2. 10-Token Expressive Shape Scale

| Token | Value | Class | Recommended Surface |
| :--- | :---: | :--- | :--- |
| None | `0px` | `.gl-shape-none` | Edge-to-edge full sheets |
| Extra Small | `4px` | `.gl-shape-xs` | Progress tracks, micro dividers |
| Small | `8px` | `.gl-shape-sm` | Compact menus, inner connected corners |
| Medium | `12px` | `.gl-shape-md` | Pressed button morph target, inputs |
| Large | `16px` | `.gl-shape-lg` | Standard rows, thumbnails |
| Large Increased | `20px` | `.gl-shape-lg-inc` | Featured cards, audio panels |
| Extra Large | `28px` | `.gl-shape-xl` | Large buttons (96px), glass tiles |
| Extra Large Increased | `32px` | `.gl-shape-xl-inc` | XL hero buttons (136px), sheets |
| Extra Extra Large | `48px` | `.gl-shape-2xl` | Spatial hero frames |
| Full | `9999px` | `.gl-shape-full` | Pills, floating nav docks, switches, toasts |

## 3. Nested Corner Math

When placing a rounded element inside a rounded container with padding `P`:

$$r_{\text{inner}} = \max(0, r_{\text{outer}} - P)$$

Example: a floating nav dock with `border-radius: 9999px` and `padding: 5px` holds pill buttons with full pill radius. A sheet with `border-radius: 36px` and `padding: 20px` holds inner action cards with `border-radius: 16px`.

## 4. Tonal Surface Hierarchy (Dark ↔ Light)

| Role | Dark | Light | Use |
| :--- | :---: | :---: | :--- |
| `--gl-surface` | `#0b0c10` | `#f4f5f8` | Primary viewport canvas |
| `--gl-surface-container-low` | `#12141a` | `#eff1f5` | Subtle grouping band |
| `--gl-surface-container` | `#171a21` | `#e9ecf2` | Standard list container |
| `--gl-surface-container-high` | `#1f222c` | `#e1e5ed` | Elevated card, `.gl-solid` sheet |
| `--gl-surface-container-highest` | `#272b37` | `#d7dce6` | Active chip, control track |

## 5. Seed Hue Presets

Swap `--gl-seed-h` and `--gl-seed-s` or add a class to `<html>`:
- `.gl-seed-cobalt` (`h: 232, s: 76%`)
- `.gl-seed-sage` (`h: 154, s: 48%`)
- `.gl-seed-amber` (`h: 34, s: 78%`)
- `.gl-seed-rose` (`h: 346, s: 66%`)
- `.gl-seed-slate` (`h: 215, s: 26%`)

## 6. Complete 35-Shape Expressive Library & Spin Loader Sequence

**35 Normalized `RoundedPolygon` Shapes:**
Arch, Arrow, Boom, Bun, Burst, Circle, ClamShell, Clover4Leaf, Clover8Leaf, Cookie4Sided, Cookie6Sided, Cookie7Sided, Cookie9Sided, Cookie12Sided, Diamond, Fan, Flower, Gem, Ghostish, Heart, Oval, Pentagon, Pill, PixelCircle, PixelTriangle, Puffy, PuffyDiamond, SemiCircle, Slanted, SoftBoom, SoftBurst, Square, Sunny, Triangle, VerySunny.

**Official `LoadingIndicator` Spin-to-Morph Sequence:**
`SoftBurst → Cookie9Sided → Pentagon → Pill → Sunny → Cookie4Sided → Oval`

**Wavy Progress Tokens:**
- Amplitude: `3.2–4.0px` (collapses to `0px` when paused)
- Wavelength: `26–36px`
- Track Gap: `6px` (`10px` around interactive tall pill thumb)
- Stop Indicator Dot: `4px` diameter at track end
