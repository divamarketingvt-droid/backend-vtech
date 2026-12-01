
/*
 * Verifitech — reusable site footer
 * ---------------------------------
 * Usage:
 * <script src="/components/site-footer.js"></script>
 * <site-footer></site-footer>
 *
 * Includes:
 * - Zoho newsletter form
 * - Footer navigation links
 * - Social media icons
 * - WhatsApp integration
 *
 * Floating Call Us button removed.
 */

(function () {
  var SCRIPT = document.currentScript;
  var SITE_ROOT = SCRIPT
    ? new URL("../", SCRIPT.src).href
    : location.origin + "/";

  var LOCAL =
    location.protocol === "file:" ||
    (/^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(
      location.hostname
    ) && location.port !== "3000");

  function fixLinks(root) {
    root.querySelectorAll('a[href^="/"]').forEach(function (a) {
      var p = a.getAttribute("href").slice(1);

      if (LOCAL) {
        p = p === "" ? "index.html" : p + ".html";
      }

      a.setAttribute("href", new URL(p, SITE_ROOT).href);
    });
  }

  if (customElements.get("site-footer")) return;

  var STYLE_ID = "site-footer-styles";

  var CSS = String.raw`
site-footer {
  display: block;
  font-family: 'Inter', sans-serif;

  --vf-bg: #f8fafc;
  --vf-bg-2: #f8fafc;
  --vf-text: #64748b;
  --vf-head: #0f172a;
  --vf-teal: #1ac2c1;
  --vf-teal-dark: #16a8a7;
  --vf-lime: #8cc63f;
  --vf-line: #cbd5e1;
}

/* ---------- shell ---------- */
site-footer .vf-footer {
  position: relative;
  overflow: hidden;
  color: var(--vf-text);
  background:
    radial-gradient(circle at 88% 0%, rgba(26, 194, 193, 0.08), transparent 42%),
    radial-gradient(circle at 0% 100%, rgba(140, 198, 63, 0.05), transparent 40%),
    linear-gradient(180deg, var(--vf-bg-2) 0%, var(--vf-bg) 100%);
  padding: 72px 0 0;
  font-size: 15px;
  line-height: 1.6;
}


site-footer .vf-cols > [class*="col-"] {
  margin-bottom: 40px;
}

/* ---------- brand column ---------- */
site-footer .vf-logo-card {
  display: inline-block;
  background: #ffffff;
  border-radius: 12px;
  padding: 6px 14px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
  margin-bottom: 20px;
}

site-footer .vf-logo-card img {
  width: 150px;
  height: auto;
  display: block;
}

site-footer .vf-about {
  color: var(--vf-text);
  margin: 0 0 18px;
  max-width: 300px;
}

site-footer .vf-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 22px;
}

site-footer .vf-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid rgba(26, 194, 193, 0.35);
  background: rgba(26, 194, 193, 0.08);
  color: #0f766e;
  font-size: 12px;
  font-weight: 600;
}

site-footer .vf-badge i {
  color: var(--vf-teal);
}

site-footer .vf-social {
  display: flex;
  gap: 10px;
}

site-footer .vf-social a {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(15, 23, 42, 0.08);
  border: 1px solid transparent;
  color: #0f172a;
  text-decoration: none;
  transition: all 0.25s ease;
}

site-footer .vf-social a:hover {
  background: var(--vf-teal);
  border-color: var(--vf-teal);
  transform: translateY(-3px);
  color: #ffffff;
}

/* ---------- headings ---------- */
site-footer .vf-head {
  color: var(--vf-head);
  font-size: 18px;
  font-weight: 700;
  margin: 0 0 24px;
  padding-bottom: 12px;
  position: relative;
}

site-footer .vf-head::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 34px;
  height: 3px;
  border-radius: 3px;
  background: linear-gradient(90deg, var(--vf-teal), var(--vf-lime));
}

site-footer .vf-head.vf-head-2 {
  margin-top: 30px;
}

/* ---------- link lists ---------- */
site-footer .vf-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

site-footer .vf-list li {
  margin: 0 0 11px;
}

site-footer .vf-list a {
  color: var(--vf-text);
  text-decoration: none;
  transition: color 0.2s ease, transform 0.2s ease;
  display: inline-block;
}

site-footer .vf-list a:hover {
  color: var(--vf-teal-dark);
  transform: translateX(3px);
}

/* Solutions: group title + nested list with a teal rail */
site-footer .vf-group {
  color: #0f172a;
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 10px;
}

site-footer .vf-group + .vf-sub {
  margin-bottom: 20px;
}

site-footer .vf-sub {
  border-left: 1px solid rgba(26, 194, 193, 0.35);
  padding-left: 14px;
}

site-footer .vf-sub li {
  margin-bottom: 8px;
}

site-footer .vf-sub a {
  font-size: 14px;
}

/* ---------- locations (dropdowns for India / USA / UAE) ---------- */
site-footer .footer-loc-dd {
  position: relative;
}

site-footer .footer-loc-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--vf-text);
  font: inherit;
  cursor: pointer;
  transition: color 0.2s ease;
}

site-footer .footer-loc-btn:hover,
site-footer .footer-loc-btn[aria-expanded="true"] {
  color: var(--vf-teal);
}

site-footer .footer-loc-btn i {
  font-size: 11px;
  transition: transform 0.2s ease;
}

site-footer .footer-loc-btn[aria-expanded="true"] i {
  transform: rotate(180deg);
}

site-footer .footer-loc-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  z-index: 1000;
  min-width: 190px;
  max-height: 300px;
  overflow-y: auto;
  margin: 0;
  padding: 6px 0;
  list-style: none;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.12);
  text-align: left;
}

site-footer .footer-loc-menu li {
  margin: 0;
}

site-footer .footer-loc-menu a {
  display: block;
  padding: 8px 16px;
  color: #0f172a;
  font-size: 14px;
  text-decoration: none;
}

site-footer .footer-loc-menu a:hover {
  background: #e0f7f7;
  color: var(--vf-teal-dark);
  transform: none;
}

/* ---------- contact + newsletter ---------- */
site-footer .vf-contact {
  list-style: none;
  padding: 0;
  margin: 0 0 6px;
}

site-footer .vf-contact li {
  display: flex;
  gap: 10px;
  margin-bottom: 14px;
  font-size: 14px;
}

site-footer .vf-contact i {
  color: var(--vf-teal);
  font-size: 15px;
  line-height: 1.5;
  flex-shrink: 0;
}

site-footer .vf-contact a {
  color: var(--vf-text);
  text-decoration: none;
  word-break: break-word;
}

site-footer .vf-contact a:hover {
  color: var(--vf-teal);
}

site-footer .vf-news-field {
  position: relative;
}

site-footer .vf-news-input {
  width: 100%;
  height: 46px;
  padding: 0 54px 0 18px;
  border-radius: 999px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: #0f172a;
  font: inherit;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s ease, background 0.2s ease;
}

site-footer .vf-news-input::placeholder {
  color: #94a3b8;
}

site-footer .vf-news-input:focus {
  border-color: var(--vf-teal);
  background: #ffffff;
  box-shadow: 0 0 0 4px rgba(26, 194, 193, 0.1);
}

site-footer .vf-news-input.is-error {
  border-color: #ef4444;
}

site-footer .vf-news-btn {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 0;
  background: linear-gradient(135deg, var(--vf-teal), var(--vf-teal-dark));
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease;
}

site-footer .vf-news-btn:hover {
  transform: translateX(2px);
}

site-footer .vf-news-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

site-footer .vf-news-error {
  display: none;
  color: #ef4444;
  font-size: 12.5px;
  margin: 6px 0 0 6px;
}

site-footer .vf-news-error.show {
  display: block;
}

site-footer .vf-news-note {
  font-size: 12px;
  color: #94a3b8;
  margin: 8px 0 0 6px;
}

/* ---------- bottom bar ---------- */
site-footer .vf-bottom {
  border-top: 1px solid var(--vf-line);
  padding: 22px 0 26px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 24px;
  font-size: 14px;
}

site-footer .vf-copy {
  margin: 0;
  color: var(--vf-text);
}

site-footer .vf-policy {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
  list-style: none;
  padding: 0;
  margin: 0;
}

site-footer .vf-policy a {
  color: var(--vf-teal-dark);
  text-decoration: none;
}

site-footer .vf-policy a:hover {
  text-decoration: underline;
}

/* ---------- responsive ---------- */
@media (max-width: 991px) {
  site-footer .vf-footer {
    padding-top: 56px;
  }

  site-footer .vf-about {
    max-width: 100%;
  }
}

@media (max-width: 575px) {
  site-footer .vf-cols > [class*="col-"] {
    margin-bottom: 32px;
  }

  site-footer .vf-bottom {
    flex-direction: column;
    text-align: center;
  }

  site-footer .vf-policy {
    justify-content: center;
  }
}

`;

  var YEAR = new Date().getFullYear();

  // Footer "Locations" row. A country with `cities` renders as a dropdown;
  // its own page is the first item. Paths are root-relative (see fixLinks).
  var BGV = "/background-verification-companies-in-";
  var BGC = "/background-check-companies-in-";
  var LOCATIONS = [
    { name: "India", href: BGV + "india", cities: [
      ["Ahmedabad", BGV + "ahmedabad"],
      ["Bengaluru", BGV + "bengaluru"],
      ["Chennai", BGV + "chennai"],
      ["Hyderabad", BGV + "hyderabad"],
      ["Mumbai", BGV + "mumbai"],
      ["Pune", BGV + "pune"]
    ]},
    { name: "USA", href: BGC + "usa", cities: [
      ["Chicago", BGC + "chicago"],
      ["Dallas", BGC + "dallas"],
      ["Houston", BGC + "houston"],
      ["Los Angeles", BGC + "los-angeles"],
      ["New York", BGC + "new-york"],
      ["Philadelphia", BGC + "philadelphia"],
      ["Phoenix", BGC + "phoenix"],
      ["San Antonio", BGC + "san-antonio"]
    ]},
    { name: "UAE", href: BGC + "uae", cities: [
      ["Abu Dhabi", BGC + "abu-dhabi"],
      ["Ajman", BGC + "ajman"],
      ["Dubai", BGC + "dubai"],
      ["Fujairah", BGC + "fujairah"],
      ["Ras Al Khaimah", BGC + "ras-al-khaimah"],
      ["Sharjah", BGC + "sharjah"],
      ["Umm Al Quwain", BGC + "umm-al-quwain"]
    ]},
    { name: "United Kingdom", href: "/countries/uk" },
    { name: "Australia", href: "/countries/aus" },
    { name: "Canada", href: BGV + "canada" },
    { name: "Ireland", href: BGC + "ireland" },
    { name: "Singapore", href: "/background-screening-companies-in-singapore" },
    { name: "Malaysia", href: BGV + "malaysia" },
    { name: "Nigeria", href: BGV + "nigeria" },
    { name: "South Africa", href: BGV + "south-africa" }
  ];

  var LOCATIONS_HTML = LOCATIONS.map(function (c, i) {
    if (!c.cities) {
      return '<li><a href="' + c.href + '">' + c.name + "</a></li>";
    }
    var id = "footer-loc-menu-" + i;
    return (
      '<li class="footer-loc-dd">' +
        '<button type="button" class="footer-loc-btn" aria-expanded="false" aria-controls="' + id + '">' +
          c.name + ' <i class="bi bi-chevron-down" aria-hidden="true"></i>' +
        "</button>" +
        '<ul class="footer-loc-menu" id="' + id + '" hidden>' +
          '<li><a href="' + c.href + '"><strong>All ' + c.name + "</strong></a></li>" +
          c.cities.map(function (city) {
            return '<li><a href="' + city[1] + '">' + city[0] + "</a></li>";
          }).join("") +
        "</ul>" +
      "</li>"
    );
  }).join("");

  var HTML = `
<footer class="vf-footer">
  <div class="container">

    <div class="row vf-cols">

      <!-- Brand -->
      <div class="col-12 col-md-6 col-lg-3">
        <a href="/" class="vf-logo-card" aria-label="Verifitech home">
          <img
            src="https://wp.verifitech.com/wp-content/uploads/2022/05/verifitech-logo.svg"
            alt="Verifitech - Background Verification &amp; Employee Screening Services"
            loading="lazy"
          />
        </a>
        <p class="vf-about">
          Global background verification for enterprises: identity,
          employment, education, address and criminal record checks through
          API, bulk upload and field verification.
        </p>
        <div class="vf-badges">
          <span class="vf-badge"><i class="bi bi-shield-check" aria-hidden="true"></i> ISO 27001:2022</span>
          <span class="vf-badge"><i class="bi bi-award" aria-hidden="true"></i> ISO 9001:2015</span>
        </div>
        <div class="vf-social">
          <a href="https://www.linkedin.com/company/verifitech/" target="_blank" rel="noopener noreferrer" aria-label="Verifitech on LinkedIn"><i class="bi bi-linkedin" aria-hidden="true"></i></a>
          <a href="https://www.facebook.com/VerifiTechInfo/" target="_blank" rel="noopener noreferrer" aria-label="Verifitech on Facebook"><i class="bi bi-facebook" aria-hidden="true"></i></a>
          <a href="https://www.youtube.com/@verifitech" target="_blank" rel="noopener noreferrer" aria-label="Verifitech on YouTube"><i class="bi bi-youtube" aria-hidden="true"></i></a>
          <a href="https://www.instagram.com/verifitech/reels/" target="_blank" rel="noopener noreferrer" aria-label="Verifitech on Instagram"><i class="bi bi-instagram" aria-hidden="true"></i></a>
          <a href="https://wa.me/919176663777" target="_blank" rel="noopener noreferrer" class="site-footer-whatsapp" aria-label="Chat with Verifitech on WhatsApp"><i class="bi bi-whatsapp" aria-hidden="true"></i></a>
        </div>
      </div>

      <!-- Solutions (same as the header menu) -->
      <div class="col-12 col-md-6 col-lg-3">
        <h2 class="vf-head">Solutions</h2>
        <h3 class="vf-group">Verification Services</h3>
        <ul class="vf-list vf-sub">
          <li><a href="/checks/id-verification">ID Verification</a></li>
          <li><a href="/checks/address-verification">Address Verification</a></li>
          <li><a href="/checks/employment-verification">Employment Verification</a></li>
          <li><a href="/checks/education-verification">Education Verification</a></li>
          <li><a href="/checks/court-record-verification">Court Record Verification</a></li>
          <li><a href="/checks/reference-check">Reference Check</a></li>
          <li><a href="/checks/din-verification">DIN Verification</a></li>
          <li><a href="/checks/directorship-check">Directorship</a></li>
        </ul>
        <h3 class="vf-group">Specialized Checks</h3>
        <ul class="vf-list vf-sub">
          <li><a href="/checks/global-database-verification">Global Database Verification</a></li>
          <li><a href="/checks/credit-check">Credit Check</a></li>
          <li><a href="/checks/gap-verification">Gap Check</a></li>
          <li><a href="/checks/social-media-verification">Social Media Verification</a></li>
          <li><a href="/checks/police-verification">Police Verification</a></li>
          <li><a href="/checks/drug-test">Drug Test Screening</a></li>
          <li><a href="/checks/vendor-due-diligence">Vendor Due Diligence</a></li>
          <li><a href="/checks/passport-verification">Passport Verification</a></li>
        </ul>
      </div>

      <!-- Resources + Company -->
      <div class="col-6 col-md-4 col-lg-2">
        <h2 class="vf-head">Resources</h2>
        <ul class="vf-list">
          <li><a href="/resources/blog">Blogs</a></li>
          <li><a href="/resources/whitepapers">Whitepapers</a></li>
          <li><a href="/resources/casestudy">Case Study</a></li>
          <li><a href="/resources/webinar">Webinar</a></li>
          <li><a href="/products/api">API</a></li>
        </ul>
        <h2 class="vf-head vf-head-2">Company</h2>
        <ul class="vf-list">
          <li><a href="/company/aboutus">About Us</a></li>
          <li><a href="/company/partnership">Partnership</a></li>
          <li><a href="/company/careers">Careers</a></li>
          <li><a href="/contact/contact">Contact</a></li>
        </ul>
      </div>

      <!-- Locations -->
      <div class="col-6 col-md-4 col-lg-2">
        <h2 class="vf-head">Locations</h2>
        <ul class="vf-list">${LOCATIONS_HTML}</ul>
      </div>

      <!-- Contact + Newsletter -->
      <div class="col-12 col-md-4 col-lg-2">
        <h2 class="vf-head">Contact Info</h2>
        <ul class="vf-contact">
          <li><i class="bi bi-geo-alt-fill" aria-hidden="true"></i><span>Module No.17, SDF-III, MEPZ SEZ, Tambaram, Chennai – 600045</span></li>
          <li><i class="bi bi-telephone-fill" aria-hidden="true"></i><a href="tel:+919176663777">+91 91766 63777</a></li>
          <li><i class="bi bi-envelope-fill" aria-hidden="true"></i><a href="mailto:connect@verifitech.com">connect@verifitech.com</a></li>
        </ul>

        <h2 class="vf-head vf-head-2">Newsletter</h2>
        <form
          action="https://forms.zohopublic.in/verifitech/form/EmailForm/formperma/SKIJ3QipRaWUwFKnGbpchcOlGRfoBCpr-GTyQfdQAUQ/htmlRecords/submit"
          name="form"
          method="POST"
          accept-charset="UTF-8"
          enctype="multipart/form-data"
          class="vf-news-form"
          novalidate>
          <input type="hidden" name="zf_referrer_name" value="">
          <input type="hidden" name="zf_redirect_url" value="">
          <input type="hidden" name="zc_gad" value="">
          <div class="vf-news-field">
            <input type="text" name="Email" checktype="c5" maxlength="255" fieldType="9"
              class="vf-news-input" placeholder="Your work email" aria-label="Work email" />
            <button type="submit" class="vf-news-btn" aria-label="Subscribe">
              <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </button>
          </div>
          <p class="vf-news-error" role="alert">Please enter a valid email address</p>
          <p class="vf-news-note">No spam. Unsubscribe anytime.</p>
        </form>
      </div>

    </div>

    <!-- Bottom bar -->
    <div class="vf-bottom">
      <p class="vf-copy">© ${YEAR} Verifitech India Info Private Limited. All rights reserved.</p>
      <ul class="vf-policy">
        <li><a href="/Privacy-policy-pages/privacypolicy">Privacy Policy</a></li>
        <li><a href="/Privacy-policy-pages/terms%20-and%20-conditions">Terms of Service</a></li>
        <li><a href="/Privacy-policy-pages/disclaimer">Disclaimer</a></li>
      </ul>
    </div>

  </div>
</footer>
`;

  var WHATSAPP_NUMBER = "919176663777";

  var WHATSAPP_MESSAGE =
    "Hi Verifitech Team,\n\nI am interested in your background verification services. Please share more details.";

  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;

    (document.head || document.documentElement).appendChild(style);
  }

  // Load Bootstrap CSS and Bootstrap Icons if missing.
  function ensureCss() {
    [
      [
        "bootstrap.min.css",
        "https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
      ],
      [
        "bootstrap-icons",
        "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css"
      ]
    ].forEach(function (n) {

      if (document.querySelector('link[href*="' + n[0] + '"]')) {
        return;
      }

      var l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = n[1];

      document.head.insertBefore(l, document.head.firstChild);

    });
  }

  // Floating Support Dashboard / Verifitech Assistant / WhatsApp buttons
  // live in their own component; load it once on every page with the footer.
  function ensureFloats() {
    if (customElements.get("site-floats") || document.querySelector('script[src*="site-floats.js"]')) return;
    var s = document.createElement("script");
    s.src = SCRIPT ? new URL("site-floats.js", SCRIPT.src).href : SITE_ROOT + "components/site-floats.js";
    document.head.appendChild(s);
  }

  function isEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  }

  class SiteFooter extends HTMLElement {

    connectedCallback() {

      if (this._ready) return;

      this._ready = true;

      ensureStyles();
      ensureCss();
      ensureFloats();

      this.innerHTML = HTML;

      fixLinks(this);

      this.bind();
    }

    bind() {

      // Location dropdowns: one open at a time; close on outside click / Esc.
      var dds = this.querySelectorAll(".footer-loc-dd");

      function closeAll(except) {
        dds.forEach(function (dd) {
          if (dd === except) return;
          dd.querySelector("button").setAttribute("aria-expanded", "false");
          dd.querySelector(".footer-loc-menu").hidden = true;
        });
      }

      dds.forEach(function (dd) {
        var btn = dd.querySelector("button");
        var menu = dd.querySelector(".footer-loc-menu");
        btn.addEventListener("click", function () {
          var open = btn.getAttribute("aria-expanded") === "true";
          closeAll(dd);
          btn.setAttribute("aria-expanded", String(!open));
          menu.hidden = open;
        });
      });

      document.addEventListener("click", function (e) {
        if (!e.target.closest || !e.target.closest(".footer-loc-dd")) closeAll();
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeAll();
      });

      // Newsletter email validation.
      var form = this.querySelector(".vf-news-form");
      var input = form.querySelector(".vf-news-input");
      var error = form.querySelector(".vf-news-error");

      form.addEventListener("submit", function (e) {

        var ok = isEmail(input.value.trim());

        input.classList.toggle("is-error", !ok);
        error.classList.toggle("show", !ok);

        if (!ok) {
          e.preventDefault();
          input.focus();
          return;
        }


        form.querySelector("button[type=submit]").disabled = true;

      });

      input.addEventListener("input", function () {

        input.classList.remove("is-error");
        error.classList.remove("show");

      });

      // WhatsApp: include current page title in message.
      this.querySelector(".site-footer-whatsapp").addEventListener(
        "click",
        function (e) {

          e.preventDefault();

          var msg =
            WHATSAPP_MESSAGE +
            (document.title
              ? "\n\nI am currently viewing: " + document.title
              : "");

          window.open(
            "https://wa.me/" +
              WHATSAPP_NUMBER +
              "?text=" +
              encodeURIComponent(msg),
            "_blank",
            "noopener"
          );

        }
      );

    }
  }

  customElements.define("site-footer", SiteFooter);

})();
