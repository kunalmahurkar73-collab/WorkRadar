---
name: "WorkRadar V4.1 — Pop Intelligence (Locked)"
description: "Locked master design system for WorkRadar V4.1 combining Pop Intelligence bento structure, expressive typography, synthetic human portraits, animated Radar AI companion, and spring-based motion."
---

## Overview

WorkRadar V4.1 — Pop Intelligence is the locked visual and interaction system for all subsequent WorkRadar screens. It pairs an asymmetric bento workspace with vibrant color blocking (electric violet, acid lime, hot coral, sky blue, solar yellow, bubblegum pink), expressive human portraits, transparent advisory AI, and spring-based motion.

### Governance & Functional Guardrails

- **Synthetic Demonstration Data:** All records, metrics, and source activity must be clearly labeled as synthetic demonstration data. Never imply live external integrations.
- **Advisory AI Only:** Radar summarizes and highlights priorities for human review. Priority scoring is deterministic and illustrative until calibration is approved.
- **Proposed Priority Factor Model (Calibration Pending):** When explaining the deterministic scoring design, reference only this proposed factor model:
  - Business impact: 25%
  - Deadline urgency: 25%
  - Blocker severity: 20%
  - Lifecycle risk: 15%
  - Escalation: 10%
  - Work item age: 5%
- **Local & Personal State:** **Mark Done** updates local WorkRadar state only. **Personal Snooze** hides an item for the current user only and must never hide critical work from other authorized users.
- **Human-Centered Ethics:** All human portraits and identities are fictional. Never introduce employee performance scoring or emotion inference.

## Colors

The palette preserves **Electric Violet** (`#5300B7` / `#D3BBFF`), **Acid Lime** (`#ACF847`), **Hot Coral** (`#FF6B81`), **Sky Blue** (`#7DD3FC`), **Solar Yellow** (`#FDE047`), and **Bubblegum Pink** (`#F472B6`) across expressive **Soft Lavender Cream** (`#FEF7FF`) light surfaces and **Midnight Purple** (`#15121B`) dark surfaces, with dedicated semantic tokens for focus, priority severity, blockers, success, and warning states.

```yaml
colors:
  lime-pop: "#ACF847"
  on-lime-pop: "#1A2E00"
  coral-pop: "#FF6B81"
  on-coral-pop: "#3D000D"
  sky-pop: "#7DD3FC"
  on-sky-pop: "#082F49"
  solar-pop: "#FDE047"
  on-solar-pop: "#422006"
  bubblegum-pop: "#F472B6"
  on-bubblegum-pop: "#500724"
  light:
    primary: "#5300B7"
    on-primary: "#FFFFFF"
    primary-container: "#EBDDFF"
    on-primary-container: "#250059"
    secondary: "#A93349"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFDADC"
    on-secondary-container: "#400010"
    tertiary: "#2B4800"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#D3FF99"
    on-tertiary-container: "#102000"
    focus: "#5300B7"
    critical: "#BA1A1A"
    on-critical: "#FFFFFF"
    critical-container: "#FFDAD6"
    on-critical-container: "#410002"
    high: "#A93349"
    on-high: "#FFFFFF"
    high-container: "#FFDADC"
    on-high-container: "#400010"
    medium: "#713F12"
    on-medium: "#FFFFFF"
    medium-container: "#FEF08A"
    on-medium-container: "#422006"
    low: "#0369A1"
    on-low: "#FFFFFF"
    low-container: "#E0F2FE"
    on-low-container: "#082F49"
    blocked: "#9F1239"
    on-blocked: "#FFFFFF"
    blocked-container: "#FFE4E6"
    on-blocked-container: "#4C0519"
    success: "#2B4800"
    on-success: "#FFFFFF"
    success-container: "#D3FF99"
    on-success-container: "#102000"
    warning: "#854D0E"
    on-warning: "#FFFFFF"
    warning-container: "#FEF9C3"
    on-warning-container: "#422006"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#410002"
    background: "#FEF7FF"
    on-background: "#1D1A24"
    surface: "#FEF7FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F9F1FF"
    surface-container: "#F3EBF9"
    surface-container-high: "#EDE5F3"
    on-surface: "#1D1A24"
    on-surface-variant: "#4A4455"
    outline: "#777082"
    outline-variant: "#CCC3D7"
  dark:
    primary: "#D3BBFF"
    on-primary: "#250059"
    primary-container: "#5B00C5"
    on-primary-container: "#EBDDFF"
    secondary: "#FFB2B9"
    on-secondary: "#400010"
    secondary-container: "#891933"
    on-secondary-container: "#FFDADC"
    tertiary: "#ACF847"
    on-tertiary: "#102000"
    tertiary-container: "#304F00"
    on-tertiary-container: "#D3FF99"
    focus: "#ACF847"
    critical: "#FFB4AB"
    on-critical: "#410002"
    critical-container: "#93000A"
    on-critical-container: "#FFDAD6"
    high: "#FFB2B9"
    on-high: "#400010"
    high-container: "#891933"
    on-high-container: "#FFDADC"
    medium: "#FDE047"
    on-medium: "#422006"
    medium-container: "#713F12"
    on-medium-container: "#FEF08A"
    low: "#7DD3FC"
    on-low: "#082F49"
    low-container: "#075985"
    on-low-container: "#E0F2FE"
    blocked: "#FDA4AF"
    on-blocked: "#4C0519"
    blocked-container: "#881337"
    on-blocked-container: "#FFE4E6"
    success: "#ACF847"
    on-success: "#102000"
    success-container: "#304F00"
    on-success-container: "#D3FF99"
    warning: "#FDE047"
    on-warning: "#422006"
    warning-container: "#713F12"
    on-warning-container: "#FEF9C3"
    error: "#FFB4AB"
    on-error: "#410002"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#15121B"
    on-background: "#E8E0EE"
    surface: "#15121B"
    surface-container-lowest: "#100D16"
    surface-container-low: "#1D1A24"
    surface-container: "#221E28"
    surface-container-high: "#2C2833"
    on-surface: "#E8E0EE"
    on-surface-variant: "#CCC3D7"
    outline: "#958DA1"
    outline-variant: "#4A4455"
```

## Typography

**Sora** drives expressive display headlines and oversized priority numerals (`tabular-nums`). **Plus Jakarta Sans** provides warm, legible UI body copy and labels. **Geist Mono** anchors deterministic scores, demo record IDs, and keyboard shortcuts. Every display level above `32px` includes a `-mobile` counterpart for viewports `< 768px`.

```yaml
typography:
  display-xl:
    fontFamily: "Sora"
    fontSize: 56px
    fontWeight: 800
    lineHeight: 60px
    letterSpacing: -1.5px
  display-xl-mobile:
    fontFamily: "Sora"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.75px
  display-lg:
    fontFamily: "Sora"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Sora"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Sora"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Sora"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.2px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Geist Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

A 12-column asymmetric bento grid at `1440px` desktop (`lg:`, `>= 1024px`) with `24px` page margins and `20px` grid gutters. Tablet (`md:`, `768px–1023px`) steps to 2-column grids; mobile (`< 768px`) collapses to a single-column stacked flow using `-mobile` display tokens.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 20px
  gutter-xl: 24px
  section: 32px
```

## Elevation & Depth

Depth is achieved through high-contrast tonal color blocking, crisp `1px–2px` structural borders on interactive cards, and subtle upward lift on hover (`translateY(-2px)`).

## Shapes

Generous pill (`9999px`) and squircle (`16px–32px`) radii keep the workspace friendly and tactile.

```yaml
rounded:
  sm: 8px
  DEFAULT: 16px
  md: 20px
  lg: 24px
  xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Spring physics with subtle overshoot (`cubic-bezier(0.34, 1.56, 0.64, 1)`) give bento cards, Radar's morphing rings, avatar tiles, and completion actions joyful physicality:

- **Entrance & List Reordering:** Staggered `popEnter` (`450ms`) with `14px` vertical travel; priority list reordering animates `transform` and `opacity` only.
- **Radar AI Companion:** Outer dashed ring rotates (`9000ms linear infinite`), inner halo pulses (`2800ms`), and core color/expression morphs across `Scanning`, `Focused`, `Alert`, and `Calm` states (`300ms`).
- **Completion & Snooze Feedback:** `Mark Done` triggers a local checkmark transition and optional 8-particle burst (`650ms`); `Snooze for Me` collapses the card locally and reveals an Undo toast (`280ms`).
- **Accessibility (`prefers-reduced-motion`):** All continuous animations (Radar spin/pulse), spring overshoots, and particle bursts are disabled when `prefers-reduced-motion: reduce` is active; state changes remain instant and legible.

```yaml
motion:
  spring-pop:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.34, 1.56, 0.64, 1)
  card-hover:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  drawer-slide:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  entrance-stagger:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.34, 1.56, 0.64, 1)
```

## Accessibility Rules

- **Contrast:** Every foreground/background pair clears WCAG AA (`>= 4.5:1` for body text, `>= 3:1` for large text and UI boundaries).
- **Keyboard & Focus:** All interactive elements are keyboard-focusable with visible `2px` focus rings (`outline-light-focus` / `dark:outline-dark-focus`); `Cmd/Ctrl+K` opens the search palette and `Escape` closes active modals/drawers.
- **Semantic Landmarks:** Screens use `<header>`, `<nav>`, `<main>`, `<aside>`, and `<section>` with explicit `aria-label` attributes.

## Visual Asset Inventory

All human portraits are synthetic, fictional personas generated locally via `generate-image` into `images/` for demonstration use only (zero real employee identities or photographs):

| File | Fictional Persona | Usage | Source & Rights |
| :--- | :--- | :--- | :--- |
| `images/avatar_maya.jpg` | Jordan Taylor / Maya Patel | Manager profile & Team Pulse | Synthetic AI portrait (`generate-image`), local demo use |
| `images/avatar_kenji.jpg` | Kenji Sato | Priority owner, unblocker, Team Pulse | Synthetic AI portrait (`generate-image`), local demo use |
| `images/avatar_marcus.jpg` | Marcus Chen | Blocked teammate, Team Pulse | Synthetic AI portrait (`generate-image`), local demo use |
| `images/avatar_sara.jpg` | Sara Al-Mansoor | Design review owner, Activity, Team Pulse | Synthetic AI portrait (`generate-image`), local demo use |
| `images/avatar_elena.jpg` | Elena Rostova | Research owner, Activity, Team Pulse | Synthetic AI portrait (`generate-image`), local demo use |
| `images/avatar_devon.jpg` | Devon Brooks | Blocked teammate, Team Pulse | Synthetic AI portrait (`generate-image`), local demo use |

## Voice & Content Strategy

Warm, direct, and human-first. Label actions with clear verbs (`Assign Owner`, `Mark Done`, `Snooze for Me`). Always mark synthetic data, illustrative scores, advisory AI, and local-only state.

## Components

Component implementations live as individual HTML sticker sheet files in `components/`. Read each file before use:

- **Navigation** → `@components/navigation.html` — `nav-topbar`, `nav-sidebar`, `nav-tabs`, `filter-chip`
- **Button** → `@components/button.html` — `button-primary`, `button-secondary`, `button-icon`, `button-with-icon`, `button-loading`
- **Card** → `@components/card.html` — `card-bento`, `card-ai-briefing`, `radar-companion`, `card-priority`, `card-blocker`
- **Badge** → `@components/badge.html` — `badge-severity`, `badge-numeric`, `chip-evidence`, `badge-dot`
- **Avatar** → `@components/avatar.html` — `avatar-portrait`, `avatar-group`, `team-pulse-tile`
- **Overlay** → `@components/overlay.html` — `evidence-inspector`, `search-palette`, `dialog-modal`, `drawer-panel`, `tooltip`, `toast-undo`
- **Form** → `@components/form.html` — `input-text`, `select-dropdown`
- **States** → `@components/states.html` — `state-skeleton`, `state-empty`, `state-error`, `state-ai-unavailable`
