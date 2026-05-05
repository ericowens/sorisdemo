# Soris — Design Tokens

Every color, typeface, spacing primitive, and motion easing used across the site, with the three-theme value matrix where it applies.

The site supports three themes — **Dark** (default), **Paper** (warm cream), **Cool** (architectural light gray). Themes are applied via `<html data-theme="paper" | "cool">`. The default (no attribute) is Dark.

The toggle persists to `localStorage` under the key `soris:theme` and is loaded by an inline script in every page's `<head>` to prevent FOUC.

---

## 1. Color tokens

All color tokens are CSS custom properties on `:root`. The scoped overrides for `:root[data-theme="paper"]` and `:root[data-theme="cool"]` live in `shared/theme.js` (injected at runtime).

### Foreground / background

| Token | Dark | Paper | Cool |
|---|---|---|---|
| `--bg` | `#0f1418` | `#f1ebdf` | `#eaedef` |
| `--text` | `#d8c5ad` | `#2a241a` | `#1a2128` |
| `--text-muted` | `rgba(216,197,173,0.62)` | `rgba(42,36,26,0.66)` | `rgba(26,33,40,0.66)` |
| `--text-faint` | `rgba(216,197,173,0.36)` | `rgba(42,36,26,0.42)` | `rgba(26,33,40,0.40)` |
| `--text-fainter` | `rgba(216,197,173,0.16)` | `rgba(42,36,26,0.22)` | `rgba(26,33,40,0.20)` |

### Rules / dividers

| Token | Dark | Paper | Cool |
|---|---|---|---|
| `--rule` | `rgba(216,197,173,0.10)` | `rgba(42,36,26,0.14)` | `rgba(26,33,40,0.12)` |
| `--rule-soft` | `rgba(216,197,173,0.05)` | `rgba(42,36,26,0.07)` | `rgba(26,33,40,0.06)` |

### Ember (the brand accent)

The ember orange is the only color that stays warm across all themes — it's the load-bearing brand color for CTAs, focus states, eyebrows, and pulse dots. Slightly desaturated on light themes for legibility.

| Token | Dark | Paper | Cool |
|---|---|---|---|
| `--ember` | `#bd5d3f` | `#b85339` | `#b85339` |
| `--ember-warm` (hover) | `#cf6e4f` | `#c9684c` | `#c9684c` |
| `--ember-soft` (border) | `rgba(189,93,63,0.32)` | `rgba(184,83,57,0.32)` | `rgba(184,83,57,0.32)` |
| `--ember-glow` (shadow) | `rgba(189,93,63,0.50)` | `rgba(184,83,57,0.40)` | `rgba(184,83,57,0.40)` |

### Animation surfaces (theme-aware)

Animations that draw via CSS or SVG use these tokens. Canvas-drawn animations read `window.sorisLineRGB()` (provided by `theme.js`) instead, which returns the RGB triplet for the active theme without an alpha — the canvas script combines it with its own alpha at draw time.

| Token | Dark | Paper | Cool |
|---|---|---|---|
| `--ghost-num` (Home: principle numerals) | `rgba(216,197,173,0.21)` | `rgba(42,36,26,0.27)` | `rgba(26,33,40,0.25)` |
| `.rule` background (Approach: scaffold hairlines) | `rgba(216,197,173,0.09)` | `rgba(42,36,26,0.18)` | `rgba(26,33,40,0.16)` |
| `.orbit` stroke (About: orbital paths) | `rgba(216,197,173,0.10)` | `rgba(42,36,26,0.18)` | `rgba(26,33,40,0.16)` |

Light-theme opacities are intentionally bumped (~1.6–1.8×) because dark text on cream/gray reads fainter than the same-alpha beige on dark, due to perceptual contrast.

---

## 2. Typography

Three families, loaded from Google Fonts via `<link>`:

```html
<link href="https://fonts.googleapis.com/css2?family=Sorts+Mill+Goudy:ital@0;1&family=Figtree:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
```

| Token | Stack | Used for |
|---|---|---|
| `--serif` | `'Sorts Mill Goudy', Georgia, serif` | All H1/H2/H3 headlines, italic emphasis, signature flourishes |
| `--sans` | `'Figtree', -apple-system, BlinkMacSystemFont, sans-serif` | Body, UI, eyebrows, buttons |
| `--mono` | `'Geist Mono', ui-monospace, monospace` | Section numbers, data callouts, eyebrow badges, microcopy |

### Type scale (clamp ranges)

All headlines use `clamp()` for fluid responsive sizing. Values below are min, preferred, max.

| Element | Range | Family | Weight | Letter-spacing |
|---|---|---|---|---|
| Home hero H1 | `clamp(40px, 4.5vw + 22px, 88px)` | serif 400 | -0.018em | line-height 1.04 |
| Approach hero H1 | `clamp(64px, 7vw + 18px, 144px)` | serif 400 | -0.024em | line-height 0.96 |
| Section H2 (most pages) | `clamp(28px, 3vw + 18px, 64px)` | serif 400 | -0.012em | line-height 1.06 |
| About intro H1 | `clamp(48px, 5vw + 18px, 96px)` | serif 400 | -0.018em | line-height 1.04 |
| Careers compact-hero H1 | `clamp(36px, 3.5vw + 14px, 60px)` | serif 400 | -0.012em | line-height 1.06 |
| Body / dek | `17–22px` | sans 400 | default | line-height 1.6–1.74 |
| Eyebrow | `11px` | sans 500 OR mono 400 | 0.20–0.26em uppercase | — |
| Mono microtype | `10–12px` | mono 400/500 | 0.06–0.18em | — |

### Italic emphasis

The serif italic is used as a tonal accent — it appears in several places:
- Home hero H1: italic for the emphasized word ("AI for the **betterment** of humanity.")
- Approach H1: `<em>` colored ember-warm (`Why the *model* matters.`)
- About hero H1: not italicized (it's a statement, not a flourish)
- Hand-drawn-feeling signatures and pull-quotes use Sorts Mill Goudy italic

---

## 3. Layout

### Container

- Standard page max-width: `1280px`
- Hero sections use the same max-width
- About's `.intro` and Approach's `.hero` both use `max-width: 1280px; margin: 0 auto;`
- Reading-width content (essays, ledgers): `max-width: 1080px`
- Single-column reading: `max-width: 760–820px` (used in V1 editorial blog explorations only — not canonical)

### Padding

- Section vertical: `144–168px` desktop, `96–120px` tablet
- Hero vertical: `168–252px` (the bigger ones — Approach manifesto + Careers compact)
- Page horizontal: `56px` on `<header>`/`<footer>`, `80px` on hero/section content
- Mobile horizontal: `24px` everywhere

### Grid / column gaps

- Hero left/right (Careers compact): `140px` desktop, `40px` mobile
- Pinned-scroll panel padding: `0 8vw`
- Section internal gaps: `64–96px`

### Z-index scale

- Nav: `100`
- Theme toggle: `9999`
- Hero text content: `2`
- Hero canvas/glow/scaffold: `1` (between bg and text)
- Spine dots (right edge): `50`
- About orbits (fixed): `1`

---

## 4. Motion

### Easings

| Token | Curve | Use |
|---|---|---|
| **Ease-out (entrance)** | `cubic-bezier(0.22, 1, 0.36, 1)` | All hero text rises (eyebrow → H1 → dek), section reveals on scroll |
| **Ease-in-out (slow)** | `cubic-bezier(0.45, 0, 0.55, 1)` | Approach scaffold (hairlines drawing in slowly), orbit fades |
| **Linear** | `linear` | Long ambient orbits, panning ambient light, cursor glow lerp |

### Standard durations

- Hero text rise: `800–1100ms` with 120–620ms stagger between elements
- Section reveal on scroll: `800–900ms`
- Theme transition (color/background): `320ms ease`
- Hover/focus state: `150–180ms`
- Pinned-scroll panel crossfade: `700–900ms`
- Scaffold line draw: `1800ms` (longer for "considered" feel)
- Orbit period: `14s / 22s / 30s / 42s` (alternating directions)

### Reduced-motion

Every animation has a `@media (prefers-reduced-motion: reduce)` fallback that either:
- Disables the animation entirely (preferred)
- OR jumps to the final state with no transition

`theme.js` and `depth.js` both check this flag at script-init time and short-circuit accordingly.

---

## 5. Component-level tokens

### Nav

- Height: `64px`
- Padding: `0 56px`
- Background: `rgba(15,20,24,0.86)` (dark) — themed by `theme.js`
- `backdrop-filter: blur(24px)`
- Border-bottom: `1px solid var(--rule-soft)`

### Footer

- Padding: `80px 56px 48px`
- 3-column grid (`1fr 1fr 1fr`), 32px gap
- Border-top: `1px solid var(--rule-soft)`

### Buttons

- **Primary CTA** (`.nav-cta`): `font-size: 13px`, `padding: 7px 16px`, `border: 1px solid var(--rule)`, `border-radius: 2px`. Hover: border to `var(--text-faint)`.
- **Inline text CTA** (`.cta-text`): underline-style, `border-bottom: 1px solid var(--text-fainter)`, `padding-bottom: 3px`. Accent variant uses ember.
- **Apply button** (`role.html` only): `background: var(--ember)`, `padding: 14px`, `border-radius: 4px`, full-width.

### Eyebrow conventions

Two variants are in use:
- **Sans eyebrow** (`.eyebrow`): `11px`, `letter-spacing: 0.26em`, uppercase, `color: var(--ember)` or `var(--text-faint)` depending on context. Used as section labels.
- **Mono eyebrow** (`.section-num` on Approach, `.preview-num` etc.): `11–13px`, `letter-spacing: 0.18em`, mono, `color: var(--ember)`. Used as numerical/positional labels (`01 / 04`).
