# Soris — Footer Spec

The footer appears on every canonical page. It's a 3-column grid: Pages / Trust / Signature. Same markup, same CSS across pages.

Blog has a slightly different footer (`.b-footer`) — a single-row centered layout — because the blog's editorial chrome is different from the rest of the site. Both are documented below.

---

## Standard footer (Home, Approach, Careers, About, Role)

### Markup

```html
<footer>
  <div>
    <span class="label">Pages</span>
    <a href="index.html">Home</a>
    <a href="approach.html">Approach</a>
    <a href="about.html">About</a>
    <a href="careers.html">Careers</a>
    <a href="blog.html">Blog</a>
  </div>
  <div>
    <span class="label">Trust</span>
    <a href="#">Privacy</a>
    <a href="#">Security</a>
    <a href="#">Equal opportunity</a>
  </div>
  <div class="footer-signature">
    Soris<br>San Francisco, CA<br>April 2026
  </div>
</footer>
```

The Trust column links to placeholders. Wire to actual policy pages when they exist.

### CSS

```css
footer {
  padding: 80px 56px 48px;
  border-top: 1px solid var(--rule-soft);
  display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 32px;
  font-family: var(--sans); font-size: 12px; color: var(--text-faint);
  max-width: 1280px; margin: 0 auto;
}
footer .label {
  display: block; font-size: 10px;
  letter-spacing: 0.22em; text-transform: uppercase;
  color: var(--text-fainter); margin-bottom: 12px;
}
footer a {
  color: var(--text-muted); text-decoration: none;
  display: block; margin-bottom: 6px; transition: color 0.15s;
}
footer a:hover { color: var(--text); }
.footer-signature {
  font-family: var(--serif); font-style: italic;
  color: var(--text-muted); font-size: 14px;
}

@media (max-width: 1024px) {
  footer { grid-template-columns: 1fr; padding: 56px 24px; }
}
```

### Per-page customization

The "Signature" cell varies slightly per page (the date stamp and section name change), but the structure stays identical. Examples:

- Home: `Soris<br>San Francisco, CA<br>April 2026`
- Careers: `Soris<br>Careers · April 2026<br>San Francisco, CA`
- About: `Soris<br>About · April 2026<br>San Francisco, CA`

If you're consolidating into a shared `<Footer>` component, treat the signature as a prop that defaults to the Home variant.

---

## Blog footer (`.b-footer`)

Blog has its own footer style — more editorial, less utility. Single horizontal row, centered.

### Markup

```html
<footer class="b-footer">
  <div class="b-footer-inner">
    <div class="b-footer-brand">
      <span class="b-footer-mark">Soris</span>
      <span class="b-footer-tag">An AI-native insurer. Built in San Francisco.</span>
    </div>
    <div class="b-footer-links">
      <a href="approach.html">Approach</a>
      <a href="about.html">About</a>
      <a href="careers.html">Careers</a>
      <a href="blog.html">Blog</a>
    </div>
    <div class="b-footer-fine">© 2026 Soris, Inc.</div>
  </div>
</footer>
```

### CSS

```css
.b-footer {
  border-top: 1px solid var(--rule-soft);
  padding: 64px 80px 48px;
  margin-top: 96px;
  font-family: var(--sans);
}
.b-footer-inner {
  max-width: 1280px; margin: 0 auto;
  display: grid; grid-template-columns: 1fr auto 1fr;
  gap: 32px; align-items: center;
}
.b-footer-brand { display: flex; flex-direction: column; gap: 6px; }
.b-footer-mark { font-family: var(--serif); font-size: 16px; color: var(--text); }
.b-footer-tag { font-size: 12px; color: var(--text-faint); }
.b-footer-links { display: flex; gap: 24px; }
.b-footer-links a {
  font-size: 12px; color: var(--text-muted); text-decoration: none;
  letter-spacing: 0.04em; transition: color 0.15s;
}
.b-footer-links a:hover { color: var(--text); }
.b-footer-fine {
  font-size: 11px; color: var(--text-fainter);
  letter-spacing: 0.10em; text-align: right;
  font-family: var(--mono);
}
@media (max-width: 720px) {
  .b-footer { padding: 40px 20px; }
  .b-footer-inner { grid-template-columns: 1fr; gap: 20px; }
  .b-footer-fine { text-align: left; }
}
```

If you're consolidating components, the blog footer can be the same `<Footer>` component with a `variant="editorial"` prop, OR you can keep it as a separate `<BlogFooter>`. Both reasonable.

---

## Theming

Both footers are token-driven (uses `var(--text-faint)`, `var(--rule-soft)`, etc.) so they automatically pick up theme changes. No per-theme overrides needed.

---

## What's not in the footer

The standard footer doesn't include:
- Newsletter signup
- Social links
- Copyright marker (only Blog has one)
- Office addresses

These were intentional omissions from the design — Soris is a small company and the footer is meant to feel restrained. If you need any of these, add them as a fourth column rather than cramming into the existing three.
