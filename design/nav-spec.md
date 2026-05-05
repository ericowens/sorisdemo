# Soris — Top Navigation Spec

The top nav is identical across every canonical page. Same markup, same CSS, same behaviors. The only thing that varies per page is which `.nav-link` carries the `active` class.

---

## Structure

```html
<nav class="nav">
  <a href="index.html" class="nav-logo" aria-label="Soris — home">
    <svg viewBox="0 0 487.06 187.48" role="img" aria-hidden="true" focusable="false">
      <!-- 8 inline paths — see shared/logo.svg for the standalone version -->
    </svg>
  </a>
  <div class="nav-links">
    <a href="about.html"     class="nav-link">About</a>
    <a href="approach.html"  class="nav-link">Approach</a>
    <a href="careers.html"   class="nav-link">Careers</a>
    <a href="blog.html"      class="nav-link">Blog</a>
    <a href="#" class="nav-cta">Get in touch</a>
  </div>
</nav>
```

The five items (four links + one CTA) appear in this exact order on every page. Don't reorder. The active page's link gets `class="nav-link active"`.

The `<a>` linking to "Get in touch" is currently a placeholder (`href="#"`). Wire it to whatever the contact endpoint is — either a `/contact` page (which doesn't exist yet — see `content-source.md`) or a mailto/intercom trigger.

---

## Visual style

### Layout

- **Position**: `fixed; top: 0; left: 0; right: 0`
- **Height**: `64px`
- **Padding**: `0 56px`
- **Display**: `flex; align-items: center; justify-content: space-between`
- **Z-index**: `100`
- **Background**: `rgba(15,20,24, 0.86)` on Dark — themed automatically by `shared/theme.js` to match the active palette
- **Backdrop-filter**: `blur(24px)`
- **Border-bottom**: `1px solid var(--rule-soft)`

### Logo

- **SVG height**: `26px`, width auto
- **Color**: `currentColor` — inherits `var(--text)` from the `<a>`. This means the logo is dark-on-light on Paper/Cool and light-on-dark on Dark, automatically.
- **Hover/focus**: `opacity: 0.82`

### Nav links

- **Font**: `13px var(--sans)`
- **Color**: `var(--text-muted)` default → `var(--text)` on hover/focus or when `.active`
- **Letter-spacing**: `0.01em`
- **Mixed case** (not uppercase)
- **No font-weight override** — uses default (`400`)
- **Gap between links**: `32px` (set on `.nav-links` flex container)

### CTA

- **Border**: `1px solid var(--rule)`
- **Padding**: `7px 16px`
- **Border-radius**: `2px`
- **Color**: `var(--text)` (full strength, not muted)
- **Font-size**: `13px`
- **Hover**: border-color shifts to `var(--text-faint)`

---

## Theming

`shared/theme.js` injects per-theme overrides for the nav background and border at runtime, since those use literal `rgba()` values (not tokens):

```css
:root[data-theme="paper"] .nav {
  background: rgba(241,235,223,0.86);
  border-bottom-color: rgba(42,36,26,0.10);
}
:root[data-theme="cool"] .nav {
  background: rgba(234,237,239,0.86);
  border-bottom-color: rgba(26,33,40,0.10);
}
```

The links and CTA inherit theme via tokens (`var(--text-muted)`, `var(--rule)`, etc.), so they update automatically.

---

## Behaviors

### Active state

Each canonical page sets `.active` on the link matching its own slug:
- `index.html` (Home): no link is active (logo serves as home indicator)
- `approach.html`: `.active` on `<a href="approach.html">`
- `careers.html`: `.active` on `<a href="careers.html">`
- `about.html`: `.active` on `<a href="about.html">`
- `blog.html`: `.active` on `<a href="blog.html">`
- `role.html`: `.active` on `<a href="careers.html">` (it's a sub-page of careers)

### Click behavior

Each link is a regular `<a href>` — no JS routing, no preventDefault. A real Next.js / Astro implementation will use `<Link>` components but the visual result is the same.

### Mobile

At `max-width: 1024px`, padding tightens to `0 24px`. Links stay visible (the site doesn't currently have a hamburger pattern — there are only 4 short labels). If you want a hamburger at narrower viewports, `< 720px` is the natural breakpoint.

---

## What was removed (don't re-introduce)

The site previously had two toggles in the nav surroundings — both are gone:

1. **Spine layout toggle** (Left / Dots / Rail) — bottom-left pill that switched between three different right-edge section nav variants. Only the **right-edge dots** variant remains; it lives on the home page only as a section scrollspy. The toggle UI is gone.
2. **Top nav style toggle** (Open / Scroll) — bottom-center pill that switched between two top-nav styles. Only the **Scroll** variant (which is what's specified above) remains. The toggle UI is gone.

The bottom-right Dark/Paper/Cool theme toggle is the *only* toggle on the production site. It's injected by `shared/theme.js`.

---

## Don't break this

The nav order, structure, and CTA wording are firm decisions. If you're tempted to:

- Reorder the links: don't. Earlier versions had inconsistent ordering across pages (Approach-first on some, About-first on others) and we explicitly standardized.
- Use UPPERCASE for the link labels: don't. We tried that on a subset of pages and rolled back to mixed case. The home page's lowercased labels are the canonical visual.
- Replace "Get in touch" with "Get a quote" or similar: don't. Earlier versions had this on the Blog only and it felt off-brand.
- Add a hamburger: only at narrow mobile breakpoints. The desktop nav stays explicit.
