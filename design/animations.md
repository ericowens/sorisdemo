# Soris — Animation Specs

Per-page hero animation specs. All animations honor `prefers-reduced-motion: reduce`.

The site has four distinct hero animation patterns, one per page. They were chosen deliberately to be siblings, not duplicates — the visual family is consistent (faint beige/dark hairlines, ember accents, slow ease-in-out timing) but each surfaces a different facet of the page's argument.

---

## Home (`pages/index.html`) — Drift entrance + ambient hero canvas + parallax

The home hero combines four pieces of motion:

### 1. Drift entrance on text

Hero eyebrow, H1, sub, and CTAs all have class `.drift`. They start at `opacity: 1` (visible by default) but if `body` has the class `.has-drift`, they enter with:
- `opacity: 0 → 1`
- `transform: translateY(24px) → 0`
- `transition: 0.9s cubic-bezier(0.22, 1, 0.36, 1)`

An IntersectionObserver should add `.in-view` to each `.drift` element as it enters viewport. (Currently the JS isn't wired — the elements are visible by default. Recommend wiring this on the production build.)

### 2. Hero canvas — Bézier streams

`<canvas id="heroCanvas">` renders three slow Bézier streams with two drifting particles per stream and a soft ember halo on each particle.

- **Stream stroke**: `rgba(<theme-line-rgb>, 0.028)` on Dark, bumped to `0.10` on Paper/Cool (the canvas reads `window.sorisLineRGB()` from `theme.js` to be theme-aware)
- **Particle radial gradient**: 10px radius, opacity peaks at `(p.alpha * 0.55)` at center, transparent at edge
- **Particle solid dot**: `r: 2–3px`, alpha varies per particle (0.15–0.40)
- **Movement**: each particle increments `t` by `0.0003–0.0008` per frame; on `t > 1`, wraps to 0
- **Bezier evaluation**: standard cubic at parameter `t`

### 3. H1 scroll-scale (via depth.js)

The H1 has `data-scroll-scale` attribute. `depth.js` watches scroll and applies:
- `transform: scale(1 - scrollPct * 0.045)` — recede ~4.5% as hero exits
- `translate3d(0, scrollPct * -8px, 0)` — slight upward drift

### 4. Parallax (custom IIFE)

Any element with `data-parallax="<rate>"` drifts relative to viewport center. Currently:
- `.hero-glow` — rate `0.12`
- Each `.principle-num` (3 ghost numerals on the "What We Believe" section) — rate `0.18`

The handler computes `distance = elementCenterY - viewportCenterY` and applies `transform: translate3d(0, -distance * rate, 0)`. Element-cached rate. RAF-throttled. Honors reduced-motion.

### Ghost numerals (Believe section)

The huge faint `01 / 02 / 03` behind each principle are `<span class="principle-num">` elements:
- Font: serif italic, `clamp(160px, 18vw, 320px)`
- Color: `var(--ghost-num)` (themed)
- Grid placement: column 2 (right), `text-align: right`
- `data-parallax="0.18"` on each

---

## Approach (`pages/approach.html`) — Vertical scaffold

Six thin vertical hairlines on the right side of the hero draw down sequentially and place an ember dot at the base of each.

- **Width allocation**: `width: 22%`, anchored `right: 0`. CSS Grid with `grid-template-columns: repeat(6, 1fr)`. Padding `80px 80px 80px 0`.
- **Hairlines** (`.rule`):
  - `width: 1px`, full container height
  - Background: `rgba(216,197,173,0.09)` (dark) — themed override sets `0.18` on Paper, `0.16` on Cool
  - `transform: scaleY(0)` initial, `transform-origin: top`
  - Transition: `transform 1800ms cubic-bezier(0.45, 0, 0.55, 1)`
  - Stagger: `400ms` between each (rules 1–6 have `transition-delay` 0, 400, 800, 1200, 1600, 2000ms)
- **Ember dots** (`.rule::after`):
  - `6×6px circle, background: var(--ember)`, `box-shadow: 0 0 10px var(--ember-glow)`
  - `transform: translate(-50%, 50%) scale(0)` → `scale(1)`, opacity `0 → 1`
  - Transition: `700ms cubic-bezier(0.45, 0, 0.55, 1)`
  - Stagger: `400ms` per dot, starting `1800ms` after page load (so the line draws before the dot lands)
- **Build/fade JS** (in `<script>` at bottom of body):
  - Add `.is-lit` to `.scaffold` at `t=800ms` (start the build)
  - Add `.is-faded` at `t=6800ms` (the wrapper fades to `opacity: 0.55`)
- **Hero entrance** (text):
  - Eyebrow: `hero-rise 800ms cubic-bezier(0.22, 1, 0.36, 1) both`, delay `120ms`
  - H1: `hero-rise 1100ms`, delay `220ms`
  - Dek: `hero-rise 1000ms`, delay `460ms`

---

## Careers (`pages/careers.html`) — Constellation

Right side of the compact hero is a `<canvas>` rendering 22–34 nodes (density-driven) connected by hairlines, with each node getting a single ember pulse-ring.

- **Mask**: `mask-image: radial-gradient(ellipse 78% 70% at 72% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 38%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0) 96%)` — the constellation fades softly at the edges.
- **Node placement**:
  - Count: `Math.max(22, Math.min(34, Math.round(W * H / 28000)))`
  - X: `rand(W * 0.40, W * 1.00)` (right-biased)
  - Y: `rand(H * 0.04, H * 0.96)`
- **Connections**: each node connects to 2–3 nearest neighbors (k = 0.4 ? 2 : 3), max distance `min(W, H) * 0.55`.
- **Drawing**:
  - Lines: `rgba(<theme-line-rgb>, 0.07)` (reads from `window.sorisLineRGB()`)
  - Node fill: `rgba(<theme-line-rgb>, 0.42 * fadeIn)` — the dot itself
  - Pulse ring: `rgba(189,93,63, (1-pp) * 0.40)` — single-shot ember ring per node, expanding 2 → 14px radius over 1600ms
- **Cycle**: 22000ms total — 0–14000ms form, 14000–18000ms hold, 18000–22000ms dissolve, then regenerate.
- **Stagger**: nodes appear 150ms apart; connections appear 300ms after both endpoints.
- **Hero entrance** (text + stats):
  - Eyebrow: 800ms delay 120ms
  - H1: 1100ms delay 220ms
  - Sub p: 1000ms delay 460ms
  - Right-column stats: 1000ms delay 620ms
  - Constellation canvas itself fades in over 1600ms starting at 780ms

---

## About (`pages/about.html`) — Orbits + pinned scroll

### Orbits ambient layer

Four organic, asymmetric closed paths centered to the right of the hero. Each carries a single ember dot tracing the path via SVG `<animateMotion>` + `<mpath>`.

- **Position**: `position: fixed; top: 50%; right: calc(80vmin / -3); width: 80vmin; height: 80vmin; transform: translateY(-50%)`. So the orbital field is sized by the smaller viewport dimension (80% of vmin) and exactly 1/3 of its width extends past the viewport's right edge.
- **Path generation**: hand-computed in Python with Catmull-Rom-to-Bezier smoothing. Each path uses `n=12` sample points around an ellipse, each radius modulated by `1 + wobble * (sin(angle*2 + phase) * 0.7 + sin(angle*3 + phase*1.4) * 0.3)`. Wobble values: `0.10, 0.13, 0.16, 0.19` for inner→outer.
- **Dots**:
  - Sizes: `r=3, 2.6, 2.4, 2.2` (inner to outer)
  - `fill: rgba(189,93,63, 0.85)` with `drop-shadow(0 0 4px rgba(189,93,63,0.55))`
  - Durations: 14s / 22s / 30s / 42s — the second and fourth dots run reversed via `keyPoints="1;0" keyTimes="0;1"`
- **Reveal + scroll-fade**:
  - Add `.is-visible` (opacity 1) at `t=700ms`
  - Bind a scroll handler that adds `.is-fading` (opacity 0) when the hero bottom drops below 30% of viewport height — so the orbits don't persist into the role list / footer.

### Pinned-scroll "We build" panels

Three full-viewport hero panels advance one at a time as the user scrolls.

- **Outer container** (`.builds-pin`): `position: relative; height: 320vh` — the tall scroll track.
- **Sticky child** (`.builds-sticky`): `position: sticky; top: 64px; height: calc(100vh - 64px); overflow: hidden`.
- **Panels** (`.hero-panel`): `position: absolute; inset: 0`. Defaults to `opacity: 0; transform: translateY(48px); pointer-events: none`. Active state (`.is-active`) is `opacity: 1; transform: translateY(0); pointer-events: auto`. Past state (`.is-past`) is `opacity: 0; transform: translateY(-48px)`.
- **Per-panel radial gradients**: each panel has CSS variables `--gx, --gy, --gx2, --gy2` set inline that drive a `::before` pseudo-element with two radial gradients (one ember-tinted at the primary spot, one beige at the secondary). Each panel has different positions for visual variety.
- **Progress hairlines** (`.hero-progress`): three `<span>`s at the bottom of the sticky region. Each has a `::after` that's an ember bar with `transform: scaleX(0)` initially, set to `scaleX(1)` for past panels and `scaleX(var(--p))` for the active panel (where `--p` is the within-panel progress 0–1).
- **JS driver**: scroll listener computes `progress = (-rect.top) / (pin.offsetHeight - viewportHeight)`. Multiplies by panel count to get a fractional `stop`, takes `Math.floor` for active index. Toggles `.is-active` and `.is-past`. Updates `--p` on the active progress span.

### Hero entrance (text)

Same staggered `hero-rise` pattern as the other pages:
- Eyebrow: 800ms delay 120ms
- H1: 1100ms delay 240ms
- Sub: 1000ms delay 480ms

---

## Cross-page conventions

### IntersectionObserver reveals

Several pages use `.reveal` class with the pattern:
- Default: `opacity: 0; transform: translateY(28px); transition: 800–900ms cubic-bezier(0.22, 1, 0.36, 1)`
- `.reveal.in-view`: `opacity: 1; transform: translateY(0)`
- IntersectionObserver adds `.in-view` when element crosses 12–14% visibility threshold

On Home and About specifically, the default state is now visible — the entrance animation is opt-in via `body.has-drift` (Home) or `body.has-reveal` (About). This means the page renders correctly even if the JS doesn't run. The opt-in class can be added on `DOMContentLoaded` if the dev wants the entrance behavior.

### depth.js layers

Loaded on every page via `<script src="../shared/depth.js" defer>`. Adds four ambient effects to `<body>`:

1. **Grain noise** (`#soris-grain`) — fixed 240×240 SVG turbulence tiled, `opacity: 0.10` with `mix-blend-mode: overlay`. On light themes (Paper/Cool), `theme.js` overrides to `opacity: 0.06` with `mix-blend-mode: multiply` so it doesn't punch through the lighter bg.
2. **Panning ambient light** (`#soris-panning-light`) — two large soft radial gradients drifting on a 56s loop. Themed for light modes.
3. **Cursor-tracked glow** (`#soris-cursor-glow`) — 720×720 radial that follows the cursor with a 0.18 lerp (gives a soft inertia trail). Disabled on touch devices and reduced-motion. Themed for light modes (`mix-blend-mode: multiply`).
4. **Reading progress hairline** (`#soris-progress`) — 1px ember bar at top of viewport, width tracks scroll percentage.

Each effect can be opted out per page via body data attributes:
- `data-grain="off"`
- `data-panning-light="off"`
- `data-cursor-glow="off"`
- `data-reading-progress="off"`

### theme.js helpers

Exposes one global function for canvas animations:

```js
window.sorisLineRGB() // returns "216,197,173" (Dark), "42,36,26" (Paper), or "26,33,40" (Cool)
```

Canvas scripts call this every frame to use a theme-correct line color. They combine the RGB triplet with their own alpha:

```js
ctx.strokeStyle = 'rgba(' + window.sorisLineRGB() + ',' + alpha + ')';
```

`theme.js` also fires a `'soris:theme-change'` window event with `detail: { mode: 'dark'|'paper'|'cool' }` when the user toggles, in case a script wants to invalidate cached colors instead of re-reading every frame.
