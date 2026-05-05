# Soris — Website Handoff

Static reference designs for the Soris marketing site, ready for a developer to translate into a production framework (Next.js, Astro, Webflow, etc.).

These pages are **faithful rendering targets, not the build target itself.** A developer should read the design specs in `design/` to understand the load-bearing decisions, then re-implement using a real component system. The HTML in `pages/` exists so they have an exact pixel reference for what each canonical state should look like.

---

## What's in this folder

```
soris-website/
├── README.md                ← you are here
├── pages/                   ← canonical static HTML, opens directly in a browser
│   ├── index.html           ← Home
│   ├── approach.html        ← Approach (manifesto + scaffold animation)
│   ├── careers.html         ← Careers (compact hero + role list + mission Q&A)
│   ├── about.html           ← About (team-forward + pinned-scroll panels + orbits)
│   ├── blog.html            ← Blog (editorial card grid)
│   └── role.html            ← Role detail (sample: Senior ML Engineer)
├── shared/                  ← assets referenced by every page
│   ├── theme.js             ← Dark/Paper/Cool toggle + CSS overrides + persistence
│   ├── depth.js             ← grain noise, ambient light, cursor glow, reading progress
│   └── logo.svg             ← Soris wordmark, standalone (also inline in each page)
├── design/                  ← what to read before writing code
│   ├── tokens.md            ← every CSS variable + their three theme values
│   ├── animations.md        ← per-page hero animation specs
│   ├── nav-spec.md          ← shared nav structure + behaviors
│   ├── footer-spec.md       ← shared footer structure
│   └── content-source.md    ← copy provenance + what's still placeholder
└── reference/               ← link out to soris-site-explorations/ for variant comparisons
```

The page count is small on purpose: 6 canonical pages, 3 shared assets, 5 specs. Everything else (variant explorations, copy reviews, hero-animation studies, blog layout drafts) is preserved in the sibling `soris-site-explorations/` folder for design-decision provenance, but is **out of scope of this handoff**.

---

## How to view it

These are plain static HTML files. Open `pages/index.html` in a browser:

```bash
# from the soris-website/ folder
open pages/index.html              # macOS
xdg-open pages/index.html          # linux
start pages/index.html             # windows
```

Or run a quick dev server (the theme toggle uses `localStorage`, which works fine over `file://` but a local server is more honest):

```bash
cd pages && python3 -m http.server 8080
# then visit http://localhost:8080/
```

Each page links to `index.html`, `approach.html`, `careers.html`, etc. as siblings. The shared scripts are at `../shared/theme.js` and `../shared/depth.js` — paths are already correct for this folder layout.

---

## Where to start as a developer

1. **Read `design/tokens.md`** first. Understanding the theme system (Dark / Paper / Cool, persisted via `localStorage`, FOUC-prevented via inline `<head>` script) is foundational — it determines how you architect themed components.

2. **Read `design/nav-spec.md` and `design/footer-spec.md`.** Both are shared across every page — these are your first two components.

3. **Read `design/animations.md`** for the per-page hero motion. Each page has a different signature animation (Home: drift entrance + canvas streams + parallax; Approach: scaffold; Careers: constellation; About: orbits + pinned scroll). They're the parts most likely to be tricky to port.

4. **Read `design/content-source.md`** before writing any copy in your CMS. It maps each block to its source in the *Soris Website Evolution Overview, Draft 2 (March 2026)* brief, and flags every place where the static HTML diverges from the brief or holds placeholder content.

5. **Open the static pages** in a browser, toggle through Dark / Paper / Cool, scroll the heroes, and resize to mobile. The static reference is your visual contract.

---

## What's load-bearing vs what's incidental

### Firm decisions — don't change without a brief update

- **Tokens**: the three-theme color matrix in `design/tokens.md`, the type scale (Sorts Mill Goudy serif + Figtree sans + Geist Mono), the ember accent.
- **IA**: the four-page structure (Home, Approach, About, Careers) plus Blog and dynamic role pages.
- **Nav structure**: 4 links + "Get in touch" CTA, in that order, on every page. Mixed-case labels at 13px.
- **Footer structure**: 3-column grid for most pages, single-row centered for Blog.
- **Approach manifesto** — the V2 visual treatment (huge serif, italic ember `<em>` accents, pull-quotes between sections) was chosen from 5 explorations.
- **About**: team-forward hero ("Built by people who've done hard things before."), 3 pinned-scroll "We build" panels, ambient orbits backdrop.
- **Careers**: compact hero with right-column stats, department tabs, 11 role rows.
- **Hero animations**: Home has hero canvas streams + parallax, Approach has scaffold, Careers has constellation, About has orbits. These were each picked from 5-variant exploration sets.

### Incidental — feel free to change

- **The HTML structure** I picked for each page. There are smarter ways to express this in JSX/Astro components.
- **Inline `<style>` blocks** — these will become per-component CSS or Tailwind classes in your real build. Token values and animation timings should map 1:1; markup structure shouldn't.
- **Inline SVG logo** in each `<nav>` — pull this out into a reusable component. Use `shared/logo.svg` directly via `<img>` if that's simpler.
- **`shared/depth.js` and `shared/theme.js`** — these are vanilla IIFE scripts. Port to React hooks / Astro islands / Vue composables as appropriate. The logic is straightforward; the asset is the *behavior*, not the implementation.
- **Page-specific JS** at the bottom of each HTML file (constellation, scaffold, orbits, pinned-scroll, parallax) — same. Port the algorithm, lose the IIFE wrapper.

---

## Known fragile bits

These need attention during the rebuild:

1. **Canvas-drawn animations** (Home hero streams, Careers constellation) read theme colors via `window.sorisLineRGB()` exposed by `theme.js`. When you port to a component framework, ensure this helper is available globally OR refactor the canvas scripts to subscribe to theme changes via React context / Astro store. The current implementation re-reads on every animation frame — fine for static HTML, may want to optimize for production.

2. **About's orbits** are `position: fixed` and need to fade out as the user scrolls past the hero. There's a scroll listener in `about.html` that adds `.is-fading` to the orbits when the hero leaves viewport. Keep this behavior.

3. **About's pinned-scroll panels** rely on `position: sticky` inside a tall outer container (`height: 320vh`). The active panel index is derived from scroll position. Don't break this — three full-viewport panels, each ~107vh of scroll track.

4. **`prefers-reduced-motion`** is respected on every animation. Honor it in the rebuild — don't introduce new motion that ignores it.

5. **FOUC prevention**: each page's `<head>` has an inline `<script>` that reads `localStorage` and sets `<html data-theme>` *before* the main CSS lays out. If you remove or async-load this script, users with Paper/Cool selected will see a flash of Dark on page load. Keep the inline script synchronous.

6. **Theme transitions**: `:root` and major surfaces have `transition: background-color 0.32s ease, color 0.32s ease, border-color 0.32s ease;` so the theme swap is smooth instead of flashy. If you remove this, switching themes will feel jarring.

---

## What's still pending (not in this handoff)

These are flagged in `design/content-source.md` and need brief-level decisions before they can be built:

1. **`/contact` page** — doesn't exist. The "Get in touch" CTA in every nav links to `#`. The brief specifies the hero copy and a segmented form (joining the team → Adly; investor or partner → AJ; something else → Louise). Build when ready.

2. **Real Blog content** — the 8 cards on `pages/blog.html` are synthetic. Wire to whatever CMS the team picks (Sanity, Contentlayer, MDX, Webflow CMS, etc.).

3. **Role pages dynamic** — the brief says `/careers/[role]` should pull from Ashby. `pages/role.html` is a static template demonstrating the visual treatment for one role. Wire to the Ashby API and template-render per role.

4. **Careers mission section** — the current "Five questions, plainly answered" Q&A doesn't match the brief's IA. The brief specifies *Why Soris* (5 reasons) + *What We're Looking For* + *Our Values* (6) + *Benefits & Compensation Philosophy*. See `design/content-source.md` for the proposed swap. **Decision needed before shipping.**

5. **About team grid** — the 6 founder bio cards exist as ready-to-publish markup at `soris-site-explorations/about/about-v2-mockup.html` but are intentionally not in the live `about.html` per the brief's "hide for now" instruction.

6. **Light-mode polish on canvas-heavy surfaces** — Paper and Cool themes work, but the canvas-drawn ambient layers (Home streams, Careers constellation) were tuned for Dark mode first. They'd benefit from per-theme tuning of opacity multipliers and blend modes.

---

## Out of scope of this handoff

Everything in the sibling `soris-site-explorations/` folder is **preserved as a design archive** but is **not part of what's being built**:

- `*-anims/` (careers-hero-anims, approach-hero-anims, about-hero-anims) — animation exploration mockups
- `*-variants/` (approach-variants, blog/v1...v5, careers/, careers-v2/, nav-explorations/, spine-alts/) — page variant explorations
- `explorations.html`, `*-mockup.html`, `copy-review.html` — review/comparison artifacts
- The `a-spine-light/`, `a-spine-enhanced.html` — abandoned palette and effect explorations

Refer to those only if you need to understand *why* a particular decision was made or *what was rejected*. The canonical content is here.

---

## A note on theme files

`theme.js` is the single source of truth for the three-theme system. It does three things:

1. **Injects a `<style>` block** at runtime containing CSS variable overrides for `:root[data-theme="paper"]` and `:root[data-theme="cool"]`, plus per-theme overrides for animation surfaces (scaffold rules, orbit paths, ghost numerals, blog image placeholders, filter bars, etc.).

2. **Injects the bottom-right toggle UI** with three buttons (Dark / Paper / Cool).

3. **Persists choice** to `localStorage` under `soris:theme` and **dispatches `'soris:theme-change'` events** on the window so canvas-based scripts can re-read colors.

It also exposes `window.sorisLineRGB()` — a global helper that returns the RGB triplet (no alpha) for the active theme's "subtle line" color. Canvas scripts on Home and Careers use it.

When you port this to a real framework, the theme system should become a context provider + a hook, but the **mechanism** (CSS custom properties switched by an attribute on `<html>`) is the right pattern. Don't move colors into JS state — keep them in CSS.

---

## Questions

If something here is unclear, the priority order for asking is:

1. Read `design/tokens.md` — most "why is this color/size?" questions are answered here.
2. Read `design/animations.md` — most "why does this scroll/transition this way?" questions are here.
3. Read `design/content-source.md` — most "is this real copy?" questions are here.
4. Open the static page in a browser and see what's rendered. The reference is the source of truth for visual.
5. Then ask the design lead.

Good luck. Build the thing.
