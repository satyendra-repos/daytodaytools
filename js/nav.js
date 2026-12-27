/* ============================================================
   DayToDay Tools — Shared Navigation & Footer
   Inject into any page via:
     <div id="nav-ph"></div>   ← header goes here
     <div id="footer-ph"></div> ← footer goes here
     <script src="../js/nav.js"></script>  (or "js/nav.js" from root)
   ============================================================ */
(function () {
  'use strict';

  /* Detect whether we are one level deep (any sub-directory) */
  const path = window.location.pathname.replace(/\\/g, '/');
  const inSub = /\/(tools|calculators|hr|finance|it|dev|bi|pages)\//.test(path);
  const base  = inSub ? '../' : '';

  /* ---- Locale & Currency Detection ----------------------------------------
   * Runs synchronously here so window.SiteLocale is available to every
   * inline <script> that follows nav.js on the page.
   * ---------------------------------------------------------------------- */
  (function setupLocale() {
    /* ISO 3166-1 alpha-2 region → ISO 4217 currency */
    var C = {
      'AF':'AFN','AL':'ALL','DZ':'DZD','AO':'AOA','AR':'ARS','AM':'AMD',
      'AU':'AUD','AT':'EUR','AZ':'AZN','BD':'BDT','BE':'EUR','BY':'BYN',
      'BG':'BGN','BR':'BRL','CA':'CAD','CL':'CLP','CN':'CNY','CO':'COP',
      'HR':'HRK','CY':'EUR','CZ':'CZK','DK':'DKK','EE':'EUR','EG':'EGP',
      'ET':'ETB','FI':'EUR','FR':'EUR','GE':'GEL','DE':'EUR','GH':'GHS',
      'GR':'EUR','HK':'HKD','HU':'HUF','IN':'INR','ID':'IDR','IE':'EUR',
      'IL':'ILS','IT':'EUR','JP':'JPY','JO':'JOD','KZ':'KZT','KE':'KES',
      'KR':'KRW','KW':'KWD','LV':'EUR','LT':'EUR','LU':'EUR','MT':'EUR',
      'MY':'MYR','MX':'MXN','MA':'MAD','MM':'MMK','NL':'EUR','NZ':'NZD',
      'NG':'NGN','NO':'NOK','PK':'PKR','PE':'PEN','PH':'PHP','PL':'PLN',
      'PT':'EUR','QA':'QAR','RO':'RON','RU':'RUB','SA':'SAR','RS':'RSD',
      'SG':'SGD','SK':'EUR','SI':'EUR','ZA':'ZAR','ES':'EUR','LK':'LKR',
      'SE':'SEK','CH':'CHF','TW':'TWD','TH':'THB','TN':'TND','TR':'TRY',
      'UA':'UAH','AE':'AED','GB':'GBP','US':'USD','UY':'UYU','VN':'VND',
    };
    var lang     = (navigator.languages && navigator.languages[0]) || navigator.language || 'en-US';
    var region   = lang.split('-')[1] ? lang.split('-')[1].toUpperCase() : lang.toUpperCase();
    var currency = C[region] || 'USD';

    try {
      var fmtCur  = new Intl.NumberFormat(lang, { style:'currency', currency:currency, minimumFractionDigits:2, maximumFractionDigits:2 });
      var fmtCur0 = new Intl.NumberFormat(lang, { style:'currency', currency:currency, minimumFractionDigits:0, maximumFractionDigits:0 });
      var sym     = (fmtCur.formatToParts(0).find(function(p){ return p.type==='currency'; }) || {}).value || '$';
      window.SiteLocale = {
        lang:     lang,
        currency: currency,
        symbol:   sym,
        /** Number with currency symbol + 2 decimal places  e.g. $1,234.56 / ₹1,23,456.78 */
        fmtCurrency:  function(n){ return fmtCur.format(n); },
        /** Number with currency symbol, no decimals  e.g. $1,235 / ₹1,23,457 */
        fmtCurrency0: function(n){ return fmtCur0.format(n); },
        /** Plain number with locale grouping, no symbol  e.g. 1,234.56 */
        fmtNum: function(n, dec){
          return new Intl.NumberFormat(lang, { maximumFractionDigits: dec === undefined ? 2 : dec }).format(n);
        },
        /** Percentage, e.g. +12.50%  or  -3.00% */
        fmtPct: function(n, dec, sign){
          dec  = dec  === undefined ? 2    : dec;
          sign = sign === undefined ? true : sign;
          var s = sign && n > 0 ? '+' : '';
          return s + parseFloat(n.toFixed(dec)).toLocaleString(lang) + '%';
        },
      };
    } catch(e) {
      /* Fallback for very old browsers */
      window.SiteLocale = {
        lang:'en-US', currency:'USD', symbol:'$',
        fmtCurrency:  function(n){ return '$'+parseFloat(n.toFixed(2)).toLocaleString(); },
        fmtCurrency0: function(n){ return '$'+Math.round(n).toLocaleString(); },
        fmtNum:       function(n){ return parseFloat(n.toFixed(2)).toLocaleString(); },
        fmtPct:       function(n,d,sign){ d=d||2; return (sign!==false&&n>0?'+':'')+n.toFixed(d)+'%'; },
      };
    }
  }());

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

        <li class="dropdown navli-dev">
          <a href="#" onclick="return false;" aria-haspopup="true" aria-expanded="false">
            Dev Tools <span class="nav-arrow">▾</span>          </a>
          <ul class="dropdown-menu" role="menu" style="min-width:220px;columns:2;column-gap:0">
            <li role="menuitem" style="break-inside:avoid"><a href="${base}dev/json-formatter.html">{ }&nbsp; JSON Formatter</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}dev/json-validator.html">✓&nbsp; JSON Validator</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}dev/xml-formatter.html">&lt;/&gt;&nbsp; XML Formatter</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}dev/base64.html">64&nbsp; Base64</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}dev/jwt-decoder.html">🔑&nbsp; JWT Decoder</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}dev/regex-tester.html">✦&nbsp; Regex Tester</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}dev/sql-formatter.html">⊞&nbsp; SQL Formatter</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}dev/sql-query-builder.html">⊞&nbsp; SQL Builder</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}dev/cron-generator.html">⏰&nbsp; Cron Generator</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}dev/uuid-generator.html">⚡&nbsp; UUID Generator</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}dev/password-generator.html">🔒&nbsp; Password Gen</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}dev/api-formatter.html">↔&nbsp; API Formatter</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}dev/html-css-minifier.html">⟨⟩&nbsp; Minifier</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}dev/timestamp-converter.html">🕐&nbsp; Timestamp</a></li>
          </ul>
        </li>

        <li class="dropdown navli-hr">
          <a href="#" onclick="return false;" aria-haspopup="true" aria-expanded="false">
            HR Tools <span class="nav-arrow">▾</span>
          </a>
          <ul class="dropdown-menu" role="menu" style="min-width:220px;columns:2;column-gap:0">
            <li role="menuitem" style="break-inside:avoid"><a href="${base}hr/salary-calculator.html">💰&nbsp; Salary Calc</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}hr/ctc-calculator.html">📊&nbsp; CTC Calculator</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}hr/inhand-salary.html">🤝&nbsp; In-hand Salary</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}hr/hike-calculator.html">📈&nbsp; Hike Calculator</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}hr/bonus-calculator.html">🎁&nbsp; Bonus Calc</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}hr/notice-period.html">📅&nbsp; Notice Period</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}hr/attrition-calculator.html">📉&nbsp; Attrition</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}hr/headcount-calculator.html">👥&nbsp; Headcount</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}hr/leave-balance.html">🏖️&nbsp; Leave Balance</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}hr/interview-evaluation.html">📋&nbsp; Interview Eval</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}hr/resume-score.html">📄&nbsp; Resume Score</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}hr/offer-comparison.html">⚖️&nbsp; Offer Comparison</a></li>
          </ul>
        </li>

        <li class="dropdown navli-finance">
          <a href="#" onclick="return false;" aria-haspopup="true" aria-expanded="false">
            Finance <span class="nav-arrow">▾</span>
          </a>
          <ul class="dropdown-menu" role="menu" style="min-width:220px;columns:2;column-gap:0">
            <li role="menuitem" style="break-inside:avoid"><a href="${base}finance/gst-calculator.html">🧾&nbsp; GST Calculator</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}finance/invoice-generator.html">📄&nbsp; Invoice Generator</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}finance/profit-margin.html">📊&nbsp; Profit Margin</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}finance/roi-calculator.html">📈&nbsp; ROI Calculator</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}finance/breakeven-calculator.html">⚖️&nbsp; Break-even</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}finance/loan-emi.html">🏦&nbsp; Loan EMI</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}finance/currency-converter.html">💱&nbsp; Currency</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}finance/depreciation-calculator.html">📉&nbsp; Depreciation</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}finance/budget-planner.html">📒&nbsp; Budget Planner</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}finance/tax-calculator.html">🧮&nbsp; Tax Calculator</a></li>
          </ul>
        </li>

        <li class="dropdown navli-it">
          <a href="#" onclick="return false;" aria-haspopup="true" aria-expanded="false">
            IT &amp; Ops <span class="nav-arrow">▾</span>
          </a>
          <ul class="dropdown-menu" role="menu" style="min-width:220px;columns:2;column-gap:0">
            <li role="menuitem" style="break-inside:avoid"><a href="${base}it/ip-lookup.html">🌐&nbsp; IP Lookup</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}it/dns-lookup.html">🔍&nbsp; DNS Lookup</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}it/whois-lookup.html">📋&nbsp; WHOIS Lookup</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}it/ssl-checker.html">🔒&nbsp; SSL Checker</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}it/uptime-checker.html">📡&nbsp; Uptime Checker</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}it/http-headers.html">📨&nbsp; HTTP Headers</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}it/password-strength.html">🔐&nbsp; Password Strength</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}it/file-hash.html">🔑&nbsp; File Hash</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}it/subnet-calculator.html">🔢&nbsp; Subnet Calc</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}it/port-lookup.html">🔌&nbsp; Port Lookup</a></li>
          </ul>
        </li>

        <li class="dropdown navli-bi">
          <a href="#" onclick="return false;" aria-haspopup="true" aria-expanded="false">
            BI &amp; Analytics <span class="nav-arrow">▾</span>
          </a>
          <ul class="dropdown-menu" role="menu" style="min-width:220px;columns:2;column-gap:0">
            <li role="menuitem" style="break-inside:avoid"><a href="${base}bi/kpi-dashboard.html">📊&nbsp; KPI Dashboard</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}bi/revenue-growth.html">📈&nbsp; Revenue Growth</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}bi/sales-conversion.html">🎯&nbsp; Sales Conversion</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}bi/cac-calculator.html">💸&nbsp; CAC Calc</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}bi/clv-calculator.html">💎&nbsp; CLV Calc</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}bi/churn-rate.html">📉&nbsp; Churn Rate</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}bi/forecast-calculator.html">🔮&nbsp; Forecast</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}bi/pareto-analysis.html">📊&nbsp; Pareto Analysis</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}bi/data-comparison.html">↔&nbsp; Data Comparison</a></li>
            <li role="menuitem" style="break-inside:avoid"><a href="${base}bi/csv-analyzer.html">📋&nbsp; CSV Analyzer</a></li>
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
        <h4>Dev Tools</h4>
        <ul>
          <li><a href="${base}dev/json-formatter.html">JSON Formatter</a></li>
          <li><a href="${base}dev/base64.html">Base64</a></li>
          <li><a href="${base}dev/jwt-decoder.html">JWT Decoder</a></li>
          <li><a href="${base}dev/regex-tester.html">Regex Tester</a></li>
          <li><a href="${base}dev/sql-formatter.html">SQL Formatter</a></li>
          <li><a href="${base}dev/password-generator.html">Password Gen</a></li>
          <li><a href="${base}dev/uuid-generator.html">UUID Generator</a></li>
          <li><a href="${base}dev/timestamp-converter.html">Timestamp</a></li>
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
        <h4>HR Tools</h4>
        <ul>
          <li><a href="${base}hr/salary-calculator.html">Salary Calculator</a></li>
          <li><a href="${base}hr/ctc-calculator.html">CTC Calculator</a></li>
          <li><a href="${base}hr/inhand-salary.html">In-hand Salary</a></li>
          <li><a href="${base}hr/hike-calculator.html">Hike Calculator</a></li>
          <li><a href="${base}hr/offer-comparison.html">Offer Comparison</a></li>
          <li><a href="${base}hr/leave-balance.html">Leave Balance</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Finance</h4>
        <ul>
          <li><a href="${base}finance/gst-calculator.html">GST Calculator</a></li>
          <li><a href="${base}finance/invoice-generator.html">Invoice Generator</a></li>
          <li><a href="${base}finance/profit-margin.html">Profit Margin</a></li>
          <li><a href="${base}finance/roi-calculator.html">ROI Calculator</a></li>
          <li><a href="${base}finance/tax-calculator.html">Tax Calculator</a></li>
          <li><a href="${base}finance/currency-converter.html">Currency Converter</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>IT &amp; Ops</h4>
        <ul>
          <li><a href="${base}it/ip-lookup.html">IP Lookup</a></li>
          <li><a href="${base}it/dns-lookup.html">DNS Lookup</a></li>
          <li><a href="${base}it/ssl-checker.html">SSL Checker</a></li>
          <li><a href="${base}it/subnet-calculator.html">Subnet Calc</a></li>
          <li><a href="${base}it/password-strength.html">Password Strength</a></li>
          <li><a href="${base}it/port-lookup.html">Port Lookup</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>BI &amp; Analytics</h4>
        <ul>
          <li><a href="${base}bi/kpi-dashboard.html">KPI Dashboard</a></li>
          <li><a href="${base}bi/revenue-growth.html">Revenue Growth</a></li>
          <li><a href="${base}bi/sales-conversion.html">Sales Conversion</a></li>
          <li><a href="${base}bi/cac-calculator.html">CAC Calculator</a></li>
          <li><a href="${base}bi/clv-calculator.html">CLV Calculator</a></li>
          <li><a href="${base}bi/pareto-analysis.html">Pareto Analysis</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="${base}index.html">Home</a></li>
          <li><a href="${base}about.html">About Us</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Legal</h4>
        <ul>
          <li><a href="${base}privacy-policy.html">Privacy Policy</a></li>
          <li><a href="${base}terms-of-service.html">Terms of Service</a></li>
          <li><a href="${base}contact.html">Contact Us</a></li>
        </ul>
      </div>

    </div>
    <div class="footer-bottom">
      <span>© ${year} Day To Day Tools. All rights reserved.</span>
      <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
        <a href="${base}about.html" style="color:#64748b;font-size:13px;transition:color .15s">About</a>
        <a href="${base}contact.html" style="color:#64748b;font-size:13px;transition:color .15s">Contact</a>
        <a href="${base}privacy-policy.html" style="color:#64748b;font-size:13px;transition:color .15s">Privacy Policy</a>
        <a href="${base}terms-of-service.html" style="color:#64748b;font-size:13px;transition:color .15s">Terms of Service</a>
      </div>
    </div>
  </div>
</footer>`;
  }

  /* ---- Set active nav item ------------------------------------ */
  function markActive() {
    const p = window.location.pathname.replace(/\\/g, '/');

    const FINANCE_PAGES = ['gst-calculator','invoice-generator','profit-margin','roi-calculator',
      'breakeven-calculator','loan-emi','currency-converter','depreciation-calculator',
      'budget-planner','tax-calculator'];

    const IT_PAGES = ['ip-lookup','dns-lookup','whois-lookup','ssl-checker','uptime-checker',
      'http-headers','password-strength','file-hash','subnet-calculator','port-lookup'];

    const HR_PAGES = ['salary-calculator','ctc-calculator','inhand-salary','hike-calculator',
      'bonus-calculator','notice-period','attrition-calculator','headcount-calculator',
      'leave-balance','interview-evaluation','resume-score','offer-comparison'];

    const DEV_PAGES = ['json-formatter','json-validator','xml-formatter','base64','jwt-decoder',
      'regex-tester','sql-formatter','sql-query-builder','cron-generator','uuid-generator',
      'password-generator','api-formatter','html-css-minifier','timestamp-converter'];

    const FUN_PAGES = ['coin-flip','wheel-spin','random-number','qr-code'];

    const BI_PAGES = ['kpi-dashboard','revenue-growth','sales-conversion','cac-calculator',
      'clv-calculator','churn-rate','forecast-calculator','pareto-analysis',
      'data-comparison','csv-analyzer'];

    const map = {
      '.navli-home':  ['/index.html', '/daytodaytools/', '/daytodaytools/index.html'],
      '.navli-tools': FUN_PAGES.map(t => `/tools/${t}`),
      '.navli-calc':  ['/calculators/'],
      '.navli-dev':   DEV_PAGES.map(t => `/dev/${t}`),
      '.navli-hr':      HR_PAGES.map(t  => `/hr/${t}`),
      '.navli-finance':  FINANCE_PAGES.map(t => `/finance/${t}`),
      '.navli-it':       IT_PAGES.map(t => `/it/${t}`),
      '.navli-bi':       BI_PAGES.map(t => `/bi/${t}`),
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

    /* Localise currency-symbol placeholders in form input addons */
    var sym = window.SiteLocale && window.SiteLocale.symbol;
    if (sym) {
      document.querySelectorAll('.input-addon-text').forEach(function(el) {
        if (/^[₹$€£¥₩]$/.test(el.textContent.trim())) el.textContent = sym;
      });
    }

    markActive();
    setupDropdowns();  /* hover-intent for desktop + tap-toggle for tablets */
    setupMobile();     /* hamburger menu for phones                          */
  }

  /* Script is placed at end of <body>, DOM is ready */
  init();
})();
