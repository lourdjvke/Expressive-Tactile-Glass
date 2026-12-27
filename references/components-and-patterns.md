# Mobile Component Blueprints

Production-ready HTML patterns aligned with thumb-zone ergonomics (44px+ hit targets, bottom-first
reach, safe-area insets, and ≤15% sticky chrome).

## 1. Dual-Pill Floating Bottom Navigation (Tether Convention)

Two compact frosted pills pinned to the lower corners — left pill for primary workspaces,
right pill for inbox/alerts. Active item expands horizontally via `--gl-default-spatial`.

```html
<nav class="gl-nav-dock" aria-label="Primary navigation">
  <div class="gl-nav-pill gl-frosted">
    <button class="on" data-tab="home">Home</button>
    <button data-tab="optics">Optics</button>
  </div>
  <div class="gl-nav-pill gl-frosted">
    <button data-tab="haptics">Haptics</button>
    <button data-tab="library">Docs</button>
  </div>
</nav>
```

## 2. M3 Expressive Split Button

```html
<div class="gl-split-btn">
  <button class="gl-btn gl-btn-md gl-btn-primary gl-split-main">Publish</button>
  <button class="gl-btn gl-btn-md gl-btn-primary gl-split-more" aria-expanded="false" aria-label="More options">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M6 9l6 6 6-6"/>
    </svg>
  </button>
</div>
```

## 3. Connected Button Group

```html
<div class="gl-btn-group" role="group" aria-label="Material surface">
  <button class="gl-btn gl-btn-sm gl-btn-filled">Tactile</button>
  <button class="gl-btn gl-btn-sm gl-btn-surface">Frosted</button>
  <button class="gl-btn gl-btn-sm gl-btn-surface">Refracted</button>
  <button class="gl-btn gl-btn-sm gl-btn-surface">Solid</button>
</div>
```

## 4. Elastic Pill Switch

```html
<button class="gl-switch" role="switch" aria-checked="true" aria-label="Haptic Soup"></button>
```

## 5. Shape-Morph Loading Indicator

```html
<div class="gl-loader" role="status" aria-label="Loading"></div>
```

## 6. Gesture & Exclusion Rules for Mobile Cards
- Tap card body: open origin-morph sheet from the card itself.
- **Mandatory Exclusion (`data-no-sheet`):** Never open the sheet when tapping nested save/bookmark buttons, play triggers, sliders, or switches inside a card. Check `target.closest('[data-no-sheet], button, a, input, [role="slider"], [role="switch"]')`.
- Long-press (`420ms`) on floating nav pills or hero actions: fire `detent` haptic, suppress the trailing `click`, and open a **viewport-clamped** glass quick menu.
- Horizontal swipe (`>40px`): reveal secondary action or toggle saved status.

## 7. Empty State (Shape-Masked Iconography)
Pair a tonal morphing polygon (`clover4 → cookie9 → softBurst → arch`, `112px`) masking an oversized `Material Symbols Rounded` icon (`opsz: 48`, `FILL: 1`) with calm title copy, one concise sentence, and a single primary CTA button.

## 8. Wavy Audio Scrubber & Progress Indicator
- Active track uses a sine wave (`amplitude: 3–4px`, `wavelength: 28–34px`, rounded caps) separated from the flat inactive track by a `6px` gap.
- Terminal `stopSize` dot (`r ≈ 2.2px`) marks completion boundary for WCAG contrast.
- Amplitude relaxes smoothly to `0px` (flat line) when playback pauses.

## 9. Reactive Neighbor-Squeezing Button Group
- On press/active, target button expands (`flex-grow: 1.38–1.65`) and morphs inner corner radii to `999px`.
- Adjacent neighbors compress (`flex-grow: 0.78`) using `--gl-fast-spatial` (`ζ = 0.6, k = 800`) without overflowing container width.

## 10. Viewport-Clamped Floating Menus
Always portal floating menus (`FAB Menu`, `Split Dropdown`, `Long-Press Shortcut Menu`) to `document.body`, measure `getBoundingClientRect()`, and clamp `left`/`top` strictly inside `[12px, vw - 12px] × [12px, vh - 12px]`, flipping vertically when space above runs out.
