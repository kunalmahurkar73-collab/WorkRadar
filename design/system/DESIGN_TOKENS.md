# WorkRadar V4.1 — Design Tokens & Tailwind Reference

## 1. Typography & Licensing
- **Display & Headlines:** `Sora` (`600`, `700`, `800`) — SIL Open Font License 1.1 (Google Fonts; bundle locally for production).
- **Body & Labels:** `Plus Jakarta Sans` (`500`, `600`, `700`) — SIL Open Font License 1.1 (Google Fonts; bundle locally for production).
- **Monospace:** `Geist Mono` (`500`, `600`) — SIL Open Font License 1.1 (Google Fonts; bundle locally for production).
- **Icons:** `Material Symbols Outlined` (`FILL 0..1, wght 100..700`) — Apache License 2.0 (bundle locally for production).

### Type Scale
| Token | Desktop | Mobile (`< 768px`) | Weight |
| :--- | :--- | :--- | :--- |
| `display-xl` | `56px / 60px` | `display-xl-mobile`: `32px / 38px` | `800` |
| `display-lg` | `40px / 46px` | `display-lg-mobile`: `28px / 34px` | `700` |
| `headline-lg` | `24px / 30px` | `24px / 30px` | `700` |
| `headline-md` | `18px / 24px` | `18px / 24px` | `600` |
| `body-lg` | `16px / 24px` | `16px / 24px` | `500` |
| `body-md` | `14px / 20px` | `14px / 20px` | `500` |
| `label-lg` | `14px / 20px` | `14px / 20px` | `700` |
| `label-sm` | `12px / 16px` | `12px / 16px` | `700` |
| `mono-md` | `13px / 18px` | `13px / 18px` | `500` |
| `mono-sm` | `12px / 16px` | `12px / 16px` | `500` |

## 2. Color Tokens (Light & Dark Polarity)
- **Pop Accents:** `lime-pop` (`#ACF847` / on `#1A2E00`), `coral-pop` (`#FF6B81` / on `#3D000D`), `sky-pop` (`#7DD3FC` / on `#082F49`), `solar-pop` (`#FDE047` / on `#422006`), `bubblegum-pop` (`#F472B6` / on `#500724`).
- **Light Surface & Brand:** `light-surface` `#FEF7FF`, `light-surface-container-lowest` `#FFFFFF`, `light-surface-container-low` `#F9F1FF`, `light-surface-container` `#F3EBF9`, `light-primary` `#5300B7`, `light-focus` `#5300B7`.
- **Dark Surface & Brand:** `dark-surface` `#15121B`, `dark-surface-container-lowest` `#100D16`, `dark-surface-container-low` `#1D1A24`, `dark-surface-container` `#221E28`, `dark-primary` `#D3BBFF`, `dark-focus` `#ACF847`.
- **Semantic Roles:** `critical`, `high`, `medium`, `low`, `blocked`, `success`, `warning`, `error` (each paired with `on-*` and `*-container` / `on-*-container`).

## 3. Spacing, Radius, Focus & Touch Targets
- **Spacing:** `gutter-xs: 4px`, `gutter-sm: 8px`, `gutter-md: 16px`, `gutter-lg: 20px`, `gutter-xl: 24px`, `section: 32px`.
- **Radius:** `sm: 8px`, `DEFAULT: 16px`, `md: 20px`, `lg: 24px`, `xl: 32px`, `full: 9999px`.
- **Focus Indicator:** `2px` visible ring (`light-focus` / `dark-focus`).
- **Touch Targets:** Minimum `44px x 44px` on mobile interactive controls.

## 4. Shared `tailwind.config.js` Reference
Note: Stitch canvas export does not support `.js` files as standalone canvas nodes; the canonical configuration is preserved in `/workspace/tailwind.config.js` and documented here for engineering handoff (`darkMode: 'class'`, all custom colors, `borderRadius`, `spacing`, `fontFamily`, `fontSize`, `transitionDuration`, and `transitionTimingFunction` tokens).
