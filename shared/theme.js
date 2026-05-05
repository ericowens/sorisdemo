/**
 * Soris site — light/dark mode toggle.
 *
 * Three themes: dark (default), paper (warm cream), cool (architectural gray).
 * Persisted in localStorage under 'soris:theme'.
 *
 * To avoid a flash of the default theme on page load, each page should
 * also include a small inline <script> in <head> that reads localStorage
 * and sets <html data-theme="..."> *before* the main CSS lays out:
 *
 *   <script>
 *     (function () {
 *       try {
 *         var t = localStorage.getItem('soris:theme');
 *         if (t === 'paper' || t === 'cool') {
 *           document.documentElement.setAttribute('data-theme', t);
 *         }
 *       } catch (e) {}
 *     })();
 *   </script>
 *
 * theme.js itself is loaded with `defer` and injects:
 *   1. CSS variable overrides per theme
 *   2. The bottom-right toggle UI
 *   3. Click handlers + persistence
 *
 * Hide on screenshots: append ?clean=1 to the URL.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'soris:theme';
  var THEMES = ['dark', 'paper', 'cool'];

  // ?clean=1 — hide the toggle (for screenshots / capture).
  var params = new URLSearchParams(location.search);
  var hidden = params.get('clean') === '1';

  // ── 1. Inject theme CSS overrides ─────────────────────────────────
  var themeCSS = [
    /* PAPER — warm cream / newsprint */
    ':root[data-theme="paper"] {',
    '  --bg: #f1ebdf;',
    '  --text: #2a241a;',
    '  --text-muted: rgba(42,36,26,0.66);',
    '  --text-faint: rgba(42,36,26,0.42);',
    '  --text-fainter: rgba(42,36,26,0.22);',
    '  --rule: rgba(42,36,26,0.14);',
    '  --rule-soft: rgba(42,36,26,0.07);',
    '  --ember: #b85339;',
    '  --ember-warm: #c9684c;',
    '  --ember-soft: rgba(184,83,57,0.32);',
    '  --ember-glow: rgba(184,83,57,0.40);',
    '}',

    /* COOL — architectural light gray */
    ':root[data-theme="cool"] {',
    '  --bg: #eaedef;',
    '  --text: #1a2128;',
    '  --text-muted: rgba(26,33,40,0.66);',
    '  --text-faint: rgba(26,33,40,0.40);',
    '  --text-fainter: rgba(26,33,40,0.20);',
    '  --rule: rgba(26,33,40,0.12);',
    '  --rule-soft: rgba(26,33,40,0.06);',
    '  --ember: #b85339;',
    '  --ember-warm: #c9684c;',
    '  --ember-soft: rgba(184,83,57,0.32);',
    '  --ember-glow: rgba(184,83,57,0.40);',
    '}',

    /* Body background uses var(--bg). Most CSS already references tokens,
       but a number of surfaces use literal hex/rgba — the rules below
       tune the most visible ones for light themes. */

    /* Nav backgrounds (most pages use a hardcoded rgba(15,20,24,...) ) */
    ':root[data-theme="paper"] .nav {',
    '  background: rgba(241,235,223,0.86);',
    '  border-bottom-color: rgba(42,36,26,0.10);',
    '}',
    ':root[data-theme="paper"] .nav.scrolled {',
    '  background: rgba(241,235,223,0.94);',
    '  border-bottom-color: rgba(42,36,26,0.14);',
    '}',
    ':root[data-theme="cool"] .nav {',
    '  background: rgba(234,237,239,0.86);',
    '  border-bottom-color: rgba(26,33,40,0.10);',
    '}',
    ':root[data-theme="cool"] .nav.scrolled {',
    '  background: rgba(234,237,239,0.94);',
    '  border-bottom-color: rgba(26,33,40,0.14);',
    '}',

    /* Selection (existing rule uses dark-mode rgb of beige) */
    ':root[data-theme="paper"] ::selection,',
    ':root[data-theme="cool"] ::selection { background: rgba(184,83,57,0.30); color: var(--text); }',

    /* depth.js layers — turn down the grain noise & ambient wash on light themes
       (those layers were tuned for dark mode and look harsh on light bg). */
    ':root[data-theme="paper"] #soris-grain,',
    ':root[data-theme="cool"]  #soris-grain  { opacity: 0.06; mix-blend-mode: multiply; }',
    ':root[data-theme="paper"] #soris-panning-light,',
    ':root[data-theme="cool"]  #soris-panning-light { opacity: 0.30; mix-blend-mode: multiply; }',
    ':root[data-theme="paper"] #soris-cursor-glow,',
    ':root[data-theme="cool"]  #soris-cursor-glow { opacity: 0.55; mix-blend-mode: multiply; }',

    /* Frosted glass surfaces — pin overlays, snackbars, etc.
       Most use rgba(15,20,24, alpha) — flip to light surface on light themes. */
    ':root[data-theme="paper"] [style*="rgba(15,20,24"] { /* leave inline styles alone */ }',

    /* ── Animation surfaces with hardcoded dark-theme beige rgba ──
       These rules override the literal beige used by the scaffold lines
       (Approach), orbit paths (About), and other ambient layers. They
       won't affect canvas-drawn content — for that, the JS reads the
       window.sorisThemeColor() helper defined below. */

    /* Ghost numerals (Home — "What we believe" principle-num) — bumped +5%
       relative to --text-fainter for each theme so they read against bg. */
    ':root                      { --ghost-num: rgba(216,197,173,0.21); }',
    ':root[data-theme="paper"]  { --ghost-num: rgba(42,36,26,0.27); }',
    ':root[data-theme="cool"]   { --ghost-num: rgba(26,33,40,0.25); }',

    /* Blog — image placeholders + filter bar (dark-mode hardcoded) */
    ':root[data-theme="paper"] .feature-art {',
    '  background:',
    '    radial-gradient(ellipse 80% 60% at 30% 30%, rgba(184,83,57,0.10) 0%, transparent 65%),',
    '    radial-gradient(ellipse 50% 40% at 75% 75%, rgba(42,36,26,0.06) 0%, transparent 60%),',
    '    linear-gradient(135deg, #e8e0d0 0%, #d8d0bd 100%);',
    '}',
    ':root[data-theme="cool"] .feature-art {',
    '  background:',
    '    radial-gradient(ellipse 80% 60% at 30% 30%, rgba(184,83,57,0.08) 0%, transparent 65%),',
    '    radial-gradient(ellipse 50% 40% at 75% 75%, rgba(26,33,40,0.06) 0%, transparent 60%),',
    '    linear-gradient(135deg, #dbe0e3 0%, #c8cfd3 100%);',
    '}',
    ':root[data-theme="paper"] .card-art {',
    '  background: linear-gradient(135deg, #e8e0d0 0%, #d8d0bd 100%);',
    '}',
    ':root[data-theme="cool"] .card-art {',
    '  background: linear-gradient(135deg, #dbe0e3 0%, #c8cfd3 100%);',
    '}',
    ':root[data-theme="paper"] .filters {',
    '  background: rgba(241,235,223,0.92);',
    '  border-bottom-color: rgba(42,36,26,0.10);',
    '}',
    ':root[data-theme="cool"] .filters {',
    '  background: rgba(234,237,239,0.92);',
    '  border-bottom-color: rgba(26,33,40,0.10);',
    '}',

    /* Approach — scaffold hairlines */
    ':root[data-theme="paper"] .rule { background: rgba(42,36,26,0.18); }',
    ':root[data-theme="cool"]  .rule { background: rgba(26,33,40,0.16); }',

    /* About — orbital paths */
    ':root[data-theme="paper"] .orbit { stroke: rgba(42,36,26,0.18); }',
    ':root[data-theme="cool"]  .orbit { stroke: rgba(26,33,40,0.16); }',
    ':root[data-theme="paper"] .orbit-center { fill: rgba(42,36,26,0.36); }',
    ':root[data-theme="cool"]  .orbit-center { fill: rgba(26,33,40,0.32); }',

    /* Home hero — ghost numerals (uses var(--text-fainter), already themed) */

    /* Careers compact-hero animations are canvas-drawn — handled by JS helper */

    /* Smooth swap when toggling */
    ':root, body, .nav, footer, section, main, header { ',
    '  transition: background-color 0.32s ease, color 0.32s ease, border-color 0.32s ease;',
    '}',
  ].join('\n');

  var themeStyle = document.createElement('style');
  themeStyle.id = 'soris-theme-styles';
  themeStyle.textContent = themeCSS;
  document.head.appendChild(themeStyle);

  if (hidden) return;

  // ── 2. Inject toggle UI ──────────────────────────────────────────
  var toggleCSS = [
    '#soris-theme-toggle {',
    '  position: fixed; bottom: 20px; right: 20px; z-index: 9999;',
    '  font-family: "Figtree", -apple-system, BlinkMacSystemFont, sans-serif;',
    '  background: rgba(15,20,24,0.86);',
    '  -webkit-backdrop-filter: blur(20px);',
    '          backdrop-filter: blur(20px);',
    '  border: 1px solid rgba(216,197,173,0.10);',
    '  border-radius: 999px;',
    '  padding: 4px;',
    '  display: flex; align-items: center; gap: 2px;',
    '  box-shadow: 0 8px 32px rgba(0,0,0,0.45);',
    '  transition: opacity 0.22s, transform 0.22s, background 0.32s, border-color 0.32s, box-shadow 0.32s;',
    '}',
    ':root[data-theme="paper"] #soris-theme-toggle {',
    '  background: rgba(241,235,223,0.92);',
    '  border-color: rgba(42,36,26,0.12);',
    '  box-shadow: 0 8px 32px rgba(42,36,26,0.18);',
    '}',
    ':root[data-theme="cool"] #soris-theme-toggle {',
    '  background: rgba(234,237,239,0.92);',
    '  border-color: rgba(26,33,40,0.10);',
    '  box-shadow: 0 8px 32px rgba(26,33,40,0.16);',
    '}',
    '#soris-theme-toggle button {',
    '  background: transparent; border: none; cursor: pointer;',
    '  font-family: inherit;',
    '  font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase;',
    '  color: rgba(216,197,173,0.50);',
    '  padding: 7px 14px; border-radius: 999px;',
    '  transition: color 0.18s ease, background 0.18s ease;',
    '}',
    '#soris-theme-toggle button:hover { color: rgba(216,197,173,0.95); background: rgba(216,197,173,0.06); }',
    ':root[data-theme="paper"] #soris-theme-toggle button { color: rgba(42,36,26,0.55); }',
    ':root[data-theme="paper"] #soris-theme-toggle button:hover { color: rgba(42,36,26,0.95); background: rgba(42,36,26,0.06); }',
    ':root[data-theme="cool"] #soris-theme-toggle button { color: rgba(26,33,40,0.55); }',
    ':root[data-theme="cool"] #soris-theme-toggle button:hover { color: rgba(26,33,40,0.95); background: rgba(26,33,40,0.06); }',
    '#soris-theme-toggle button.active {',
    '  background: var(--ember, #bd5d3f); color: #f1ebdf;',
    '  box-shadow: 0 0 10px rgba(189,93,63,0.40);',
    '}',
    '#soris-theme-toggle button:focus-visible {',
    '  outline: 1px solid var(--ember, #bd5d3f); outline-offset: 2px;',
    '}',
    '@media (max-width: 640px) {',
    '  #soris-theme-toggle { right: 12px; bottom: 12px; }',
    '  #soris-theme-toggle button { padding: 6px 11px; font-size: 9px; }',
    '}',
    '@media (prefers-reduced-motion: reduce) {',
    '  #soris-theme-toggle, #soris-theme-toggle button { transition: none; }',
    '}',
  ].join('\n');

  var toggleStyle = document.createElement('style');
  toggleStyle.textContent = toggleCSS;
  document.head.appendChild(toggleStyle);

  function build() {
    var bar = document.createElement('div');
    bar.id = 'soris-theme-toggle';
    bar.setAttribute('role', 'radiogroup');
    bar.setAttribute('aria-label', 'Theme');
    bar.innerHTML =
      '<button type="button" data-theme-mode="dark" role="radio">Dark</button>' +
      '<button type="button" data-theme-mode="paper" role="radio">Paper</button>' +
      '<button type="button" data-theme-mode="cool" role="radio">Cool</button>';
    document.body.appendChild(bar);

    var btns = bar.querySelectorAll('button[data-theme-mode]');

    function set(mode) {
      if (THEMES.indexOf(mode) === -1) mode = 'dark';
      if (mode === 'dark') {
        document.documentElement.removeAttribute('data-theme');
      } else {
        document.documentElement.setAttribute('data-theme', mode);
      }
      try { localStorage.setItem(STORAGE_KEY, mode); } catch (e) {}
      btns.forEach(function (b) {
        var on = b.dataset.themeMode === mode;
        b.classList.toggle('active', on);
        b.setAttribute('aria-checked', on ? 'true' : 'false');
      });
      // Notify canvas-based animations they should re-read colors
      window.dispatchEvent(new CustomEvent('soris:theme-change', { detail: { mode: mode } }));
    }

    btns.forEach(function (b) {
      b.addEventListener('click', function () { set(b.dataset.themeMode); });
    });

    // Initialize from storage (or current html attribute, set by inline FOUC-prevention)
    var initial = document.documentElement.getAttribute('data-theme');
    if (THEMES.indexOf(initial) === -1) {
      try { initial = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    }
    if (THEMES.indexOf(initial) === -1) initial = 'dark';
    set(initial);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }

  // ── 4. Helper for canvas-drawn animations ───────────────────────
  // Returns the RGB triplet (no alpha) appropriate for the current
  // theme's "subtle line" color. Canvas scripts use this:
  //   ctx.strokeStyle = 'rgba(' + window.sorisLineRGB() + ',0.07)';
  // It re-reads on every call so scripts that listen for the
  // 'soris:theme-change' event will pick up the new color on next frame.
  window.sorisLineRGB = function () {
    var t = document.documentElement.getAttribute('data-theme');
    if (t === 'paper') return '42,36,26';
    if (t === 'cool')  return '26,33,40';
    return '216,197,173'; // dark (default)
  };
})();
