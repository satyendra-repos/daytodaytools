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
      <img src="${base}assets/favicon.svg" alt="DayToDay Tools icon" class="logo-img" width="36" height="36">
      <span>Day To Day <strong>Tools</strong></span>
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
            <li role="menuitem"><a href="${base}tools/qr-code.html">&#x1F4F1;&nbsp; QR Code Generator</a></li>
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
          <img src="${base}assets/favicon.svg" alt="DayToDay Tools icon" class="logo-img" width="36" height="36">
          <span>Day To Day <strong>Tools</strong></span>
        </a>
        <p>Free everyday tools for everyone. No sign-up, no downloads — just open and use.</p>
      </div>

      <div class="footer-col">
        <h4>Tools</h4>
        <ul>
          <li><a href="${base}tools/coin-flip.html">Coin Flip</a></li>
          <li><a href="${base}tools/wheel-spin.html">Spin Wheel</a></li>
          <li><a href="${base}tools/random-number.html">Random Number</a></li>
          <li><a href="${base}tools/qr-code.html">QR Code Generator</a></li>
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

  /* ---- Desktop dropdown hover-intent -------------------------------- */
  /*
   * Pure-CSS :hover is unreliable here because:
   *   – The <li>'s layout box only covers its in-flow children (<a>),
   *     NOT the absolutely-positioned dropdown-menu.
   *   – Moving the cursor through the visual gap between the <a> and the
   *     menu briefly leaves the <li>'s box, firing mouseleave.
   *   – Even with the CSS ::after bridge, slow/diagonal cursor movement
   *     on some trackpads and all touch-screen-hover simulations fails.
   *
   * This JS layer adds a 300 ms grace window: if the cursor re-enters
   * either the <li> OR the menu within 300 ms, the close is cancelled.
   * It also handles tap-to-open on tablets (where there is no hover).
   */
  function setupDropdowns() {
    document.querySelectorAll('.main-nav .dropdown').forEach(function(dd) {
      var menu    = dd.querySelector('.dropdown-menu');
      var trigger = dd.querySelector('a');
      if (!menu) return;

      var closeTimer = null;

      function openMenu() {
        clearTimeout(closeTimer);
        /* Close any sibling dropdowns */
        document.querySelectorAll('.main-nav .dropdown.dd-open').forEach(function(other) {
          if (other !== dd) other.classList.remove('dd-open');
        });
        dd.classList.add('dd-open');
      }

      function scheduleClose() {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(function() {
          dd.classList.remove('dd-open');
        }, 300); /* 300 ms grace period */
      }

      /* ---- Mouse (desktop) ---- */
      dd.addEventListener('mouseenter',   openMenu);
      dd.addEventListener('mouseleave',   scheduleClose);
      /* Attach separately to the menu: it lies outside the <li> layout box,
         so moving into it fires mouseleave on the <li>.
         When pointer-events:auto is set (via .dd-open), these events fire. */
      menu.addEventListener('mouseenter', openMenu);
      menu.addEventListener('mouseleave', scheduleClose);

      /* ---- Touch / tablet: tap trigger to toggle ---- */
      if (trigger) {
        trigger.addEventListener('click', function(e) {
          /* e.detail === 0 means keyboard Enter — let that through */
          if (e.detail === 0) return;
          e.preventDefault();
          if (dd.classList.contains('dd-open')) {
            dd.classList.remove('dd-open');
          } else {
            openMenu();
          }
        });
      }
    });

    /* Close all dropdowns when clicking outside the nav */
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.main-nav')) {
        document.querySelectorAll('.main-nav .dropdown.dd-open').forEach(function(dd) {
          dd.classList.remove('dd-open');
        });
      }
    });

    /* Close all dropdowns on Escape */
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.main-nav .dropdown.dd-open').forEach(function(dd) {
          dd.classList.remove('dd-open');
        });
      }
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
    setupDropdowns();  /* hover-intent for desktop + tap-toggle for tablets */
    setupMobile();     /* hamburger menu for phones                          */
  }

  /* Script is placed at end of <body>, DOM is ready */
  init();
})();
