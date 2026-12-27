/* ============================================================
   DayToDay Tools — Shared Navigation & Footer
   Inject into any page via:
     <div id="nav-ph"></div>   ← header goes here
     <div id="footer-ph"></div> ← footer goes here
     <script src="../js/nav.js"></script>  (or "js/nav.js" from root)
   ============================================================ */
(function () {
  'use strict';

  /* Detect whether we are one level deep (tools/ or calculators/) */
  const path = window.location.pathname.replace(/\\/g, '/');
  const inSub = /\/(tools|calculators)\//.test(path);
  const base  = inSub ? '../' : '';

  /* ---- Navigation HTML ---------------------------------------- */
  function buildNav() {
    return `
<header class="site-header" role="banner">
  <div class="container">
    <a href="${base}index.html" class="logo" aria-label="DayToDay Tools home">
      <span class="logo-icon">🔧</span>
      <span>DayToDay<strong>Tools</strong></span>
    </a>

    <nav class="main-nav" id="mainNav" role="navigation" aria-label="Main navigation">
      <ul>
        <li class="navli-home">
          <a href="${base}index.html">Home</a>
        </li>

        <li class="dropdown navli-tools">
          <a href="#" onclick="return false;" aria-haspopup="true" aria-expanded="false">
            Tools <span class="nav-arrow">▾</span>
          </a>
          <ul class="dropdown-menu" role="menu">
            <li role="menuitem"><a href="${base}tools/coin-flip.html">🪙&nbsp; Coin Flip</a></li>
            <li role="menuitem"><a href="${base}tools/wheel-spin.html">🎡&nbsp; Spin Wheel</a></li>
            <li role="menuitem"><a href="${base}tools/random-number.html">🎲&nbsp; Random Number</a></li>
          </ul>
        </li>

        <li class="dropdown navli-calc">
          <a href="#" onclick="return false;" aria-haspopup="true" aria-expanded="false">
            Calculators <span class="nav-arrow">▾</span>
          </a>
          <ul class="dropdown-menu" role="menu">
            <li role="menuitem"><a href="${base}calculators/emi-calculator.html">🏦&nbsp; EMI Calculator</a></li>
            <li role="menuitem"><a href="${base}calculators/calculator.html">🔢&nbsp; Calculator</a></li>
          </ul>
        </li>
      </ul>
    </nav>

    <button class="mobile-menu-btn" id="mobileBtn"
            aria-label="Toggle navigation" aria-controls="mainNav" aria-expanded="false">
      ☰
    </button>
  </div>
</header>`;
  }

  /* ---- Footer HTML -------------------------------------------- */
  function buildFooter() {
    const year = new Date().getFullYear();
    return `
<footer class="site-footer" role="contentinfo">
  <div class="container">
    <div class="footer-grid">

      <div class="footer-brand">
        <a href="${base}index.html" class="logo" aria-label="DayToDay Tools home">
          <span class="logo-icon">🔧</span>
          <span>DayToDay<strong>Tools</strong></span>
        </a>
        <p>Free everyday tools for everyone. No sign-up, no downloads — just open and use.</p>
      </div>

      <div class="footer-col">
        <h4>Tools</h4>
        <ul>
          <li><a href="${base}tools/coin-flip.html">Coin Flip</a></li>
          <li><a href="${base}tools/wheel-spin.html">Spin Wheel</a></li>
          <li><a href="${base}tools/random-number.html">Random Number</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Calculators</h4>
        <ul>
          <li><a href="${base}calculators/emi-calculator.html">EMI Calculator</a></li>
          <li><a href="${base}calculators/calculator.html">Calculator</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="${base}index.html">Home</a></li>
          <li><a href="${base}index.html#tools">All Tools</a></li>
          <li><a href="${base}index.html#calculators">Calculators</a></li>
        </ul>
      </div>

    </div>
    <div class="footer-bottom">
      <span>© ${year} DayToDay Tools. All rights reserved.</span>
      <span>Free tools, forever.</span>
    </div>
  </div>
</footer>`;
  }

  /* ---- Set active nav item ------------------------------------ */
  function markActive() {
    const p = window.location.pathname.replace(/\\/g, '/');

    const map = {
      '.navli-home':  ['/index.html', '/daytodaytools/', '/daytodaytools/index.html'],
      '.navli-tools': ['/tools/'],
      '.navli-calc':  ['/calculators/'],
    };

    Object.entries(map).forEach(([sel, patterns]) => {
      const matched = patterns.some(pp => {
        if (pp.endsWith('/')) return p.includes(pp);
        return p.endsWith(pp) || p === pp;
      });
      if (matched) {
        const el = document.querySelector(sel);
        if (el) el.classList.add('active');
      }
    });

    // Also highlight the exact page link in dropdowns
    document.querySelectorAll('.dropdown-menu a').forEach(link => {
      try {
        const href = new URL(link.href).pathname.replace(/\\/g, '/');
        if (href === p) link.style.cssText = 'color: var(--clr-primary); font-weight: 700;';
      } catch (_) { /* ignore */ }
    });
  }

  /* ---- Mobile menu toggle ------------------------------------ */
  function setupMobile() {
    const btn = document.getElementById('mobileBtn');
    const nav = document.getElementById('mainNav');
    if (!btn || !nav) return;

    btn.addEventListener('click', e => {
      e.stopPropagation();
      const isOpen = nav.classList.toggle('open');
      btn.textContent = isOpen ? '✕' : '☰';
      btn.setAttribute('aria-expanded', isOpen);
    });

    /* Close on outside click */
    document.addEventListener('click', e => {
      if (!e.target.closest('.site-header')) {
        nav.classList.remove('open');
        btn.textContent = '☰';
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    /* Close on ESC */
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.textContent = '☰';
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }

  /* ---- Bootstrap -------------------------------------------- */
  function init() {
    const navEl    = document.getElementById('nav-ph');
    const footerEl = document.getElementById('footer-ph');

    if (navEl)    navEl.innerHTML    = buildNav();
    if (footerEl) footerEl.innerHTML = buildFooter();

    markActive();
    setupMobile();
  }

  /* Script is placed at end of <body>, DOM is ready */
  init();
})();
