# Typography, Variable Iconography & Layout Grid

Exact Material 3 Expressive specifications for the 30-style typography scale, Material Symbols
variable font axes, and 4dp/8dp layout rhythm.

## 1. Complete 30-Style Typography Scale (15 Baseline + 15 Emphasized)

Emphasized roles share identical `font-size` and `line-height` with their baseline partner
so state changes never shift surrounding layout geometry.

| Role | Class (Baseline / Emphasized) | Size / Line-Height | Tracking | Weight (Base → Emph) |
| :--- | :--- | :---: | :---: | :---: |
| Display Large | `.gl-type-display-l` / `-em` | `57px / 64px` | `-0.25px` | `400 → 500` |
| Display Medium | `.gl-type-display-m` / `-em` | `45px / 52px` | `0px` | `400 → 500` |
| Display Small | `.gl-type-display-s` / `-em` | `36px / 44px` | `0px` | `400 → 500` |
| Headline Large | `.gl-type-headline-l` / `-em` | `32px / 40px` | `0px` | `400 → 500` |
| Headline Medium | `.gl-type-headline-m` / `-em` | `28px / 36px` | `0px` | `400 → 500` |
| Headline Small | `.gl-type-headline-s` / `-em` | `24px / 32px` | `0px` | `400 → 500` |
| Title Large | `.gl-type-title-l` / `-em` | `22px / 28px` | `0px` | `400 → 500` |
| Title Medium | `.gl-type-title-m` / `-em` | `16px / 24px` | `+0.15px` | `500 → 700` |
| Title Small | `.gl-type-title-s` / `-em` | `14px / 20px` | `+0.1px` | `500 → 700` |
| Body Large | `.gl-type-body-l` / `-em` | `16px / 24px` | `+0.5px` | `400 → 500` |
| Body Medium | `.gl-type-body-m` / `-em` | `14px / 20px` | `+0.25px` | `400 → 500` |
| Body Small | `.gl-type-body-s` / `-em` | `12px / 16px` | `+0.4px` | `400 → 500` |
| Label Large | `.gl-type-label-l` / `-em` | `14px / 20px` | `+0.1px` | `500 → 700` |
| Label Medium | `.gl-type-label-m` / `-em` | `12px / 16px` | `+0.5px` | `500 → 700` |
| Label Small | `.gl-type-label-s` / `-em` | `11px / 16px` | `+0.5px` | `500 → 700` |

## 2. Material Symbols Variable Axes

| Axis | Range | Purpose | Tactile Glass Class |
| :--- | :---: | :--- | :--- |
| `FILL` | `0..1` | Unfilled outline (`0`) to solid active glyph (`1`) | `.gl-icon` → `.gl-icon-fill` |
| `wght` | `100..700` | Stroke weight matching neighboring typography | `400` default, `500–600` active |
| `GRAD` | `-25..200` | Optical weight tweak without changing bounding box; `-25` cuts glare on dark glass | `.gl-icon-dark-low`, `.gl-icon-emph` |
| `opsz` | `20..48` | Stroke compensation matched to physical icon size | `.gl-icon-sm` (20), default (24), `.gl-icon-lg` (40), `.gl-icon-xl` (48) |

## 3. Spacing Grid (4dp / 8dp)

- `4px` (`gl-p-1`, `gl-gap-1`): Micro gap between icon and label
- `8px` (`gl-p-2`, `gl-gap-2`): Connected button group / inner list stacking
- `16px` (`gl-p-4`, `gl-gap-4`): Compact mobile viewport margins & floating element edge inset
- `24px` (`gl-p-6`, `gl-gap-6`): Section separation & expanded sheet padding
