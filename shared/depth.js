/**
 * Soris site explorations — shared depth & atmosphere layer.
 *
 * Adds material and spatial richness across all directions without requiring
 * per-page DOM changes. Each effect is opt-out via data attributes on <body>:
 *   data-grain="off"            — disable grain noise overlay
 *   data-panning-light="off"    — disable slow ambient light pan
 *   data-cursor-glow="off"      — disable cursor-tracked highlight
 *   data-reading-progress="off" — disable top reading-progress hairline
 *
 * Honors prefers-reduced-motion: motion-based effects degrade to static.
 *
 * Wired in alongside switcher.js:
 *   <script src="./depth.js" defer></script>
 */
(function () {
  'use strict';

  var body = document.body;
  if (body.dataset.depth === 'off') return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Inject styles once ─────────────────────────────────────────
  var style = document.createElement('style');
  style.textContent = [
    /* 1. Grain noise — material surface texture */
    '#soris-grain {',
    '  position: fixed; inset: 0; pointer-events: none; z-index: 9998;',
    '  background-image: url("data:image/svg+xml;utf8,' +
      '<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22240%22 height=%22240%22>' +
      '<filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.92%22 numOctaves=%222%22 stitchTiles=%22stitch%22/>' +
      '<feColorMatrix values=%220 0 0 0 0.85  0 0 0 0 0.78  0 0 0 0 0.68  0 0 0 0.42 0%22/></filter>' +
      '<rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>");',
    '  background-size: 240px 240px;',
    '  opacity: 0.10; mix-blend-mode: overlay;',
    '}',
    /* 2. Panning ambient light — slow, off-axis, behind content */
    '#soris-panning-light {',
    '  position: fixed; inset: -10%; pointer-events: none; z-index: 0;',
    '  background:',
    '    radial-gradient(ellipse 38% 28% at 30% 30%, rgba(216,197,173,0.055) 0%, transparent 62%),',
    '    radial-gradient(ellipse 28% 22% at 75% 70%, rgba(189,93,63,0.030) 0%, transparent 60%);',
    '  mix-blend-mode: screen;',
    '  will-change: transform;',
    '  animation: soris-light-pan 56s ease-in-out infinite;',
    '}',
    '@keyframes soris-light-pan {',
    '  0%   { transform: translate(-2%, -2%) rotate(0deg); }',
    '  25%  { transform: translate(3%, -1%) rotate(0.4deg); }',
    '  50%  { transform: translate(2%, 4%) rotate(0deg); }',
    '  75%  { transform: translate(-1%, 2%) rotate(-0.4deg); }',
    '  100% { transform: translate(-2%, -2%) rotate(0deg); }',
    '}',
    /* 3. Cursor-tracked subtle glow */
    '#soris-cursor-glow {',
    '  position: fixed; top: 0; left: 0;',
    '  width: 720px; height: 720px;',
    '  pointer-events: none; z-index: 0;',
    '  background: radial-gradient(circle, rgba(216,197,173,0.045) 0%, rgba(216,197,173,0.012) 30%, transparent 60%);',
    '  transform: translate3d(-9999px, -9999px, 0);',
    '  margin: -360px 0 0 -360px;',
    '  mix-blend-mode: screen;',
    '  will-change: transform;',
    '  transition: opacity 0.3s ease;',
    '  opacity: 0;',
    '}',
    '#soris-cursor-glow.visible { opacity: 1; }',
    /* 4. Reading progress — single thin rust hairline at top */
    '#soris-progress {',
    '  position: fixed; top: 0; left: 0;',
    '  height: 1px; width: 0;',
    '  background: linear-gradient(90deg, transparent, var(--ember, #bd5d3f) 80%, var(--ember-warm, #cf6e4f));',
    '  z-index: 10000;',
    '  pointer-events: none;',
    '  box-shadow: 0 0 8px var(--ember-glow, rgba(189,93,63,0.50));',
    '  transition: width 0.08s linear;',
    '}',
    /* Reduced motion */
    '@media (prefers-reduced-motion: reduce) {',
    '  #soris-panning-light { animation: none; }',
    '  #soris-cursor-glow { display: none; }',
    '  #soris-progress { transition: none; }',
    '}',
    /* Ensure interactive content paints above ambient layers */
    'main, nav, header, footer, section, aside, .stage, .card { position: relative; }',
  ].join('\n');
  document.head.appendChild(style);

  // ── 1. Grain ──────────────────────────────────────────────────
  if (body.dataset.grain !== 'off') {
    var grain = document.createElement('div');
    grain.id = 'soris-grain';
    grain.setAttribute('aria-hidden', 'true');
    body.appendChild(grain);
  }

  // ── 2. Panning light ──────────────────────────────────────────
  if (body.dataset.panningLight !== 'off') {
    var light = document.createElement('div');
    light.id = 'soris-panning-light';
    light.setAttribute('aria-hidden', 'true');
    body.appendChild(light);
  }

  // ── 3. Cursor glow (skip on touch devices and reduced motion) ─
  var isTouch = matchMedia('(hover: none)').matches;
  if (body.dataset.cursorGlow !== 'off' && !isTouch && !reduceMotion) {
    var glow = document.createElement('div');
    glow.id = 'soris-cursor-glow';
    glow.setAttribute('aria-hidden', 'true');
    body.appendChild(glow);

    // Eased lerp toward cursor — adds inertia, feels less mechanical
    var targetX = -9999, targetY = -9999;
    var currentX = -9999, currentY = -9999;
    var rafId = null;

    function step() {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      glow.style.transform = 'translate3d(' + currentX + 'px,' + currentY + 'px,0)';
      if (Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = null;
      }
    }

    document.addEventListener('mousemove', function (e) {
      targetX = e.clientX;
      targetY = e.clientY;
      glow.classList.add('visible');
      if (!rafId) rafId = requestAnimationFrame(step);
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      glow.classList.remove('visible');
    });
  }

  // ── 4. Reading progress ───────────────────────────────────────
  if (body.dataset.readingProgress !== 'off') {
    var progress = document.createElement('div');
    progress.id = 'soris-progress';
    progress.setAttribute('aria-hidden', 'true');
    body.appendChild(progress);

    var ticking = false;
    function updateProgress() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      progress.style.width = pct + '%';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(updateProgress);
        ticking = true;
      }
    }, { passive: true });
    updateProgress();
  }

  // ── 5. Hero h1 scroll-scale ─ subtle (5%) recede as hero exits ─
  // Opt-in: any element with [data-scroll-scale] gets this treatment.
  if (!reduceMotion) {
    var scaleTargets = document.querySelectorAll('[data-scroll-scale]');
    if (scaleTargets.length) {
      var heroEl = document.querySelector('.hero, .title-block') || document.body;
      function updateScale() {
        var heroH = heroEl.offsetHeight || window.innerHeight;
        var sy = window.scrollY;
        var pct = Math.min(1, sy / heroH);
        var scale = 1 - pct * 0.045;
        var translate = pct * -8;
        scaleTargets.forEach(function (el) {
          el.style.transform = 'translate3d(0,' + translate + 'px,0) scale(' + scale.toFixed(4) + ')';
          el.style.transformOrigin = 'left top';
        });
      }
      var scaleTicking = false;
      window.addEventListener('scroll', function () {
        if (!scaleTicking) {
          requestAnimationFrame(function () { updateScale(); scaleTicking = false; });
          scaleTicking = true;
        }
      }, { passive: true });
      updateScale();
    }
  }
})();
