/*
 * Verifitech — floating buttons (bottom-right of every page)
 * ----------------------------------------------------------
 *   1. Support Dashboard  -> /helpcenter/support
 *   2. Verifitech Assistant (chat: Service / Career / Support -> POST /api/submit-request)
 *   3. WhatsApp           -> wa.me with the current page title + URL
 *
 * Usage: loaded automatically by site-footer.js. To use on a page without the
 * footer component:
 *   <script src="/components/site-floats.js"></script>
 *   <site-floats></site-floats>
 * (If <site-floats> is missing, the script adds it to <body> by itself.)
 *
 * Old copies of these buttons written directly into a page (.support-dashboard-float,
 * #whatsappFloat / .whatsapp-float, .call-float, #chatIcon / #chatContainer) are
 * removed when this loads, so a page never shows two sets.
 */
(function () {
  if (customElements.get("site-floats")) return;

  var SCRIPT = document.currentScript;
  var SITE_ROOT = SCRIPT ? new URL("../", SCRIPT.src).href : location.origin + "/";
  var LOCAL = location.protocol === "file:" ||
    (/^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(location.hostname) && location.port !== "3000");

  function siteUrl(path) {
    var p = path.replace(/^\//, "");
    if (LOCAL) p = p === "" ? "index.html" : p + ".html";
    return new URL(p, SITE_ROOT).href;
  }

  // ---------- settings ----------
  var SUPPORT_PATH = "/helpcenter/support";
  var CAREERS_PATH = "/company/careers";
  var WHATSAPP_NUMBER = "919176663777";
  var WHATSAPP_MESSAGE =
    "Hi Verifitech Team,\n\nI am interested in your background verification services. Please share more details.";
  var API_URL = (location.protocol === "file:" ? "" : location.origin) + "/api/submit-request";
  var DEPT_EMAILS = {
    service: "connect@verifitech.com",
    career: "hr@verifitech.com",
    support: "support@verifitech.com"
  };
  var BGV_SERVICES = [
    ["👤", "Employee Background Check"],
    ["🏠", "Tenant Verification"],
    ["🔍", "Criminal Record Check"],
    ["🎓", "Education Verification"],
    ["💼", "Employment History"],
    ["📝", "Other"]
  ];

  var STYLE_ID = "site-floats-styles";
  var CSS = String.raw`
site-floats {
  --vff-teal: #1ac2c1;
  --vff-teal-dark: #129b9a;
  --vff-wa: #25d366;
  --vff-wa-dark: #128c7e;
  font-family: 'Inter', system-ui, sans-serif;
}

/* ---------- button stack ---------- */
site-floats .vff-stack {
  position: fixed;
  right: 28px;
  bottom: 28px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: center;
}

site-floats .vff-btn {
  position: relative;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff !important;
  text-decoration: none !important;
  cursor: pointer;
  padding: 0;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

site-floats .vff-btn svg { width: 26px; height: 26px; display: block; }

site-floats .vff-btn:hover,
site-floats .vff-btn:focus-visible { transform: scale(1.08); outline: none; }

site-floats .vff-support {
  background: linear-gradient(135deg, var(--vff-teal), var(--vff-teal-dark));
  box-shadow: 0 4px 20px rgba(26, 194, 193, 0.4);
}

site-floats .vff-chat {
  background: linear-gradient(135deg, #0f172a, #1e3a5f);
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.35);
}

site-floats .vff-chat::after {
  /* small "online" dot */
  content: "";
  position: absolute;
  top: 3px;
  right: 3px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #22c55e;
  border: 2px solid #fff;
}

site-floats .vff-wa {
  background: linear-gradient(135deg, var(--vff-wa), var(--vff-wa-dark));
  box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
}

/* tooltip */
site-floats .vff-tip {
  position: absolute;
  right: 72px;
  top: 50%;
  transform: translateY(-50%);
  background: #0f172a;
  color: #fff;
  padding: 8px 13px;
  border-radius: 7px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.2s ease, right 0.2s ease;
}

site-floats .vff-tip::after {
  content: "";
  position: absolute;
  right: -5px;
  top: 50%;
  transform: translateY(-50%);
  border: 5px solid transparent;
  border-right: 0;
  border-left-color: #0f172a;
}

site-floats .vff-btn:hover .vff-tip,
site-floats .vff-btn:focus-visible .vff-tip {
  opacity: 1;
  visibility: visible;
  right: 76px;
}

site-floats.vff-open .vff-stack { display: none; }

/* ---------- chat panel ---------- */
site-floats .vff-panel {
  position: fixed;
  right: 28px;
  bottom: 28px;
  z-index: 10000;
  width: 380px;
  max-width: calc(100vw - 20px);
  height: 560px;
  max-height: calc(100vh - 56px);
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 16px 48px rgba(15, 23, 42, 0.22);
  display: none;
  flex-direction: column;
  overflow: hidden;
  color: #0f172a;
  font-size: 14px;
  line-height: 1.5;
  text-align: left;
}

site-floats.vff-open .vff-panel {
  display: flex;
  animation: vff-up 0.25s ease;
}

@keyframes vff-up {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: none; }
}

site-floats .vff-head {
  background: linear-gradient(135deg, var(--vff-teal), var(--vff-teal-dark));
  color: #fff;
  padding: 14px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

site-floats .vff-head-left { display: flex; align-items: center; gap: 12px; }

site-floats .vff-ava {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #fff;
  color: var(--vff-teal-dark);
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

site-floats .vff-head h3 { margin: 0; font-size: 16px; font-weight: 700; color: #fff; }

site-floats .vff-head small { font-size: 12px; opacity: 0.92; display: flex; align-items: center; gap: 6px; }

site-floats .vff-head small::before {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #bbf7d0;
}

site-floats .vff-close {
  background: rgba(255, 255, 255, 0.2);
  border: 0;
  color: #fff;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  font-size: 16px;
  cursor: pointer;
}

site-floats .vff-close:hover { background: rgba(255, 255, 255, 0.32); }

site-floats .vff-body {
  flex: 1;
  overflow-y: auto;
  padding: 18px 16px;
  background: #f8fafc;
}

site-floats .vff-msg { display: flex; gap: 8px; margin-bottom: 14px; align-items: flex-end; }

site-floats .vff-msg .vff-ava {
  width: 28px;
  height: 28px;
  font-size: 12px;
  background: linear-gradient(135deg, var(--vff-teal), var(--vff-teal-dark));
  color: #fff;
}

site-floats .vff-bubble {
  background: #fff;
  border: 1px solid #e2e8f0;
  padding: 10px 14px;
  border-radius: 14px 14px 14px 4px;
  max-width: 85%;
  word-wrap: break-word;
}

site-floats .vff-msg.vff-user { justify-content: flex-end; }

site-floats .vff-msg.vff-user .vff-bubble {
  background: linear-gradient(135deg, var(--vff-teal), var(--vff-teal-dark));
  color: #fff;
  border: 0;
  border-radius: 14px 14px 4px 14px;
}

site-floats .vff-typing { display: inline-flex; gap: 4px; padding: 12px 14px; }

site-floats .vff-typing span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #94a3b8;
  animation: vff-dot 1.2s infinite;
}

site-floats .vff-typing span:nth-child(2) { animation-delay: 0.2s; }
site-floats .vff-typing span:nth-child(3) { animation-delay: 0.4s; }

@keyframes vff-dot {
  0%, 60%, 100% { transform: none; }
  30% { transform: translateY(-6px); }
}

site-floats .vff-depts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 10px; }

site-floats .vff-dept {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 10px 6px;
  cursor: pointer;
  text-align: center;
  font: inherit;
  transition: border-color 0.2s, transform 0.2s;
}

site-floats .vff-dept:hover { border-color: var(--vff-teal); transform: translateY(-2px); }
site-floats .vff-dept b { display: block; font-size: 13px; margin-top: 2px; color: #0f172a; }
site-floats .vff-dept small { display: block; font-size: 11px; color: #64748b; line-height: 1.3; }
site-floats .vff-dept .vff-emoji { font-size: 20px; }

site-floats .vff-opts { display: flex; flex-direction: column; gap: 6px; margin-top: 10px; }

site-floats .vff-opt {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 9px 12px;
  text-align: left;
  cursor: pointer;
  font: inherit;
  color: #0f172a;
}

site-floats .vff-opt:hover { border-color: var(--vff-teal); background: #ecfeff; }

site-floats .vff-action,
site-floats .vff-send-final {
  display: inline-block;
  margin-top: 10px;
  background: linear-gradient(135deg, var(--vff-teal), var(--vff-teal-dark));
  color: #fff !important;
  border: 0;
  border-radius: 10px;
  padding: 9px 16px;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none !important;
}

site-floats .vff-send-final { width: 100%; }
site-floats .vff-action:disabled,
site-floats .vff-send-final:disabled { opacity: 0.6; cursor: not-allowed; }

site-floats .vff-back {
  display: block;
  margin-top: 10px;
  background: none;
  border: 0;
  padding: 0;
  color: #64748b;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}

site-floats .vff-back:hover { color: var(--vff-teal-dark); }

site-floats .vff-textarea {
  width: 100%;
  margin-top: 10px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 9px 12px;
  font: inherit;
  resize: vertical;
  outline: none;
}

site-floats .vff-textarea:focus { border-color: var(--vff-teal); }

site-floats .vff-review { background: #f8fafc; border-radius: 10px; padding: 8px 12px; margin-top: 8px; }

site-floats .vff-row {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 5px 0;
  border-bottom: 1px dashed #e2e8f0;
  font-size: 13px;
}

site-floats .vff-row:last-child { border-bottom: 0; }
site-floats .vff-row span:first-child { color: #64748b; }
site-floats .vff-row span:last-child { font-weight: 600; text-align: right; word-break: break-word; }

site-floats .vff-ok {
  background: #ecfdf5;
  border-left: 4px solid #22c55e;
  border-radius: 10px;
  padding: 12px;
  font-size: 13px;
}

site-floats .vff-err {
  background: #fef2f2;
  border-left: 4px solid #ef4444;
  color: #991b1b;
  border-radius: 10px;
  padding: 10px 12px;
  font-size: 13px;
  margin-bottom: 8px;
}

site-floats .vff-input-row {
  display: flex;
  gap: 8px;
  padding: 12px;
  border-top: 1px solid #e2e8f0;
  background: #fff;
}

site-floats .vff-input {
  flex: 1;
  min-width: 0;
  border: 1px solid #e2e8f0;
  border-radius: 999px;
  padding: 10px 16px;
  font: inherit;
  outline: none;
}

site-floats .vff-input:focus { border-color: var(--vff-teal); }
site-floats .vff-input:disabled { background: #f1f5f9; }

site-floats .vff-send {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 0;
  background: linear-gradient(135deg, var(--vff-teal), var(--vff-teal-dark));
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}

site-floats .vff-send:disabled { opacity: 0.5; cursor: not-allowed; }

site-floats .vff-spin {
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid #fff;
  border-top-color: transparent;
  border-radius: 50%;
  animation: vff-spin 0.9s linear infinite;
  vertical-align: -2px;
  margin-right: 6px;
}

@keyframes vff-spin { to { transform: rotate(360deg); } }

/* ---------- phones / tablets ---------- */
@media (max-width: 991px) {
  site-floats .vff-stack { right: 16px; bottom: 16px; gap: 12px; }
  site-floats .vff-btn { width: 50px; height: 50px; }
  site-floats .vff-btn svg { width: 22px; height: 22px; }
  site-floats .vff-tip { display: none; }
}

@media (max-width: 575px) {
  site-floats .vff-panel {
    right: 10px;
    left: 10px;
    bottom: 10px;
    width: auto;
    max-width: none;
    max-height: calc(100vh - 20px);
  }
}
`;

  var ICON = {
    support: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2z"/><path d="M3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/><path d="M18 17v1a3 3 0 0 1-3 3h-3"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.4-4 8-9 8a9.9 9.9 0 0 1-4.3-.9L3 20l1.4-3.7A7.5 7.5 0 0 1 3 12c0-4.4 4-8 9-8s9 3.6 9 8z"/></svg>',
    whatsapp: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.6 2.3A7.8 7.8 0 0 0 7.9 0C3.6 0 .1 3.5.1 7.8c0 1.4.4 2.7 1 3.9L0 16l4.4-1.1a7.8 7.8 0 0 0 3.7.9c4.3 0 7.8-3.5 7.8-7.8 0-2.1-.8-4.1-2.3-5.6M7.9 14.5a6.5 6.5 0 0 1-3.3-.9l-.2-.1-2.6.7.7-2.5-.2-.3a6.5 6.5 0 0 1-1-3.5 6.5 6.5 0 0 1 6.5-6.5c1.7 0 3.4.7 4.6 1.9a6.5 6.5 0 0 1 1.9 4.6c0 3.6-2.9 6.6-6.4 6.6m3.6-4.9c-.2-.1-1.2-.6-1.4-.6-.2-.1-.3-.1-.4.1l-.6.8c-.1.1-.2.1-.4 0a5.3 5.3 0 0 1-2.6-2.3c-.2-.3.2-.3.6-1.1.1-.1 0-.2 0-.3l-.6-1.5c-.2-.4-.3-.3-.4-.3h-.4a.7.7 0 0 0-.5.2c-.2.2-.7.7-.7 1.6s.7 1.8.8 2c.1.1 1.4 2.1 3.3 2.9 1.2.5 1.7.6 2.3.5.4-.1 1.2-.5 1.4-1s.2-.9.1-1c0-.1-.2-.1-.4-.2"/></svg>',
    send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>'
  };

  var HTML =
    '<div class="vff-stack">' +
      '<a class="vff-btn vff-support" href="' + siteUrl(SUPPORT_PATH) + '" target="_blank" rel="noopener noreferrer" aria-label="Support Dashboard">' +
        ICON.support + '<span class="vff-tip">Support Dashboard</span></a>' +
      '<button type="button" class="vff-btn vff-chat" aria-label="Chat with Verifitech Assistant" aria-controls="vff-panel" aria-expanded="false">' +
        ICON.chat + '<span class="vff-tip">Verifitech Assistant</span></button>' +
      '<a class="vff-btn vff-wa" href="https://wa.me/' + WHATSAPP_NUMBER + '" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">' +
        ICON.whatsapp + '<span class="vff-tip">Chat on WhatsApp</span></a>' +
    '</div>' +
    '<section class="vff-panel" id="vff-panel" role="dialog" aria-label="Verifitech Assistant">' +
      '<header class="vff-head">' +
        '<div class="vff-head-left"><div class="vff-ava">V</div>' +
          '<div><h3>Verifitech Assistant</h3><small>Online</small></div></div>' +
        '<button type="button" class="vff-close" aria-label="Close chat">✕</button>' +
      '</header>' +
      '<div class="vff-body" aria-live="polite"></div>' +
      '<form class="vff-input-row" novalidate>' +
        '<input type="text" class="vff-input" placeholder="Select an option above..." aria-label="Your message" disabled>' +
        '<button type="submit" class="vff-send" aria-label="Send" disabled>' + ICON.send + '</button>' +
      '</form>' +
    '</section>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }

  function removeLegacy(keep) {
    document.querySelectorAll(
      ".support-dashboard-float, #whatsappFloat, .whatsapp-float, .call-float, #chatIcon, #chatContainer"
    ).forEach(function (el) {
      if (!keep.contains(el)) el.remove();
    });
  }

  class SiteFloats extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;

      if (!document.getElementById(STYLE_ID)) {
        var st = document.createElement("style");
        st.id = STYLE_ID;
        st.textContent = CSS;
        (document.head || document.documentElement).appendChild(st);
      }

      this.innerHTML = HTML;
      this.body = this.querySelector(".vff-body");
      this.input = this.querySelector(".vff-input");
      this.sendBtn = this.querySelector(".vff-send");
      this.chatBtn = this.querySelector(".vff-chat");
      this.reset();
      this.bind();

      var self = this;
      removeLegacy(self);
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () { removeLegacy(self); });
      }
    }

    // ---------- state ----------
    reset() {
      this.data = { firstName: "", email: "", phone: "", company: "", department: "",
                    serviceType: "", issueDescription: "", recipientEmail: "" };
      this.step = "welcome";
      this.dept = "";
      this.busy = false;
      this.started = false;
      this.body.innerHTML = "";
      this.bot("👋 Hi there! I'm <strong>Verifitech Assistant</strong>. How can I help you today?");
      this.lockInput();
    }

    // ---------- open / close ----------
    open() {
      this.classList.add("vff-open");
      this.chatBtn.setAttribute("aria-expanded", "true");
      if (!this.started) {
        this.started = true;
        this.later(this.showDepartments);
      }
    }
    close() {
      this.classList.remove("vff-open");
      this.chatBtn.setAttribute("aria-expanded", "false");
      this.chatBtn.focus();
    }

    // ---------- chat helpers ----------
    scroll() { this.body.scrollTop = this.body.scrollHeight; }

    bot(html) {
      var m = document.createElement("div");
      m.className = "vff-msg";
      m.innerHTML = '<div class="vff-ava">V</div><div class="vff-bubble">' + html + "</div>";
      this.body.appendChild(m);
      this.scroll();
      return m;
    }

    user(text) {
      var m = document.createElement("div");
      m.className = "vff-msg vff-user";
      m.innerHTML = '<div class="vff-bubble">' + esc(text) + "</div>";
      this.body.appendChild(m);
      this.scroll();
    }

    // show the typing dots, then run fn
    later(fn) {
      var self = this;
      var t = document.createElement("div");
      t.className = "vff-msg";
      t.innerHTML = '<div class="vff-ava">V</div><div class="vff-bubble vff-typing"><span></span><span></span><span></span></div>';
      setTimeout(function () {
        self.body.appendChild(t);
        self.scroll();
        setTimeout(function () { t.remove(); fn.call(self); }, 700);
      }, 250);
    }

    ask(step, html, placeholder) {
      this.step = step;
      this.later(function () {
        this.bot(html);
        this.input.disabled = false;
        this.sendBtn.disabled = false;
        this.input.placeholder = placeholder;
        this.input.focus();
      });
    }

    lockInput() {
      this.input.disabled = true;
      this.sendBtn.disabled = true;
      this.input.placeholder = "Select an option above...";
    }

    // ---------- flow ----------
    showDepartments() {
      this.step = "departments";
      this.dept = "";
      this.lockInput();
      this.bot(
        "How can we help you? Select a department:" +
        '<div class="vff-depts">' +
          '<button type="button" class="vff-dept" data-dept="service"><span class="vff-emoji">🛠️</span><b>Service</b><small>BGV &amp; verification</small></button>' +
          '<button type="button" class="vff-dept" data-dept="career"><span class="vff-emoji">💼</span><b>Career</b><small>Job openings</small></button>' +
          '<button type="button" class="vff-dept" data-dept="support"><span class="vff-emoji">🎧</span><b>Support</b><small>Customer support</small></button>' +
        "</div>"
      );
    }

    selectDept(dept) {
      this.dept = dept;
      this.data.department = dept;
      this.data.recipientEmail = DEPT_EMAILS[dept] || DEPT_EMAILS.service;
      this.data.serviceType = "";
      this.data.issueDescription = "";
      this.user(cap(dept));
      this.later(function () {
        if (dept === "service") {
          this.bot(
            "Select a BGV service:" +
            '<div class="vff-opts">' +
              BGV_SERVICES.map(function (s) {
                return '<button type="button" class="vff-opt" data-service="' + esc(s[1]) + '">' + s[0] + " " +
                  (s[1] === "Other" ? "Other Service" : esc(s[1])) + "</button>";
              }).join("") +
            "</div>" +
            '<button type="button" class="vff-back" data-go="depts">← Back</button>'
          );
        } else if (dept === "career") {
          this.bot(
            "You've selected the <strong>Career</strong> department." +
            '<br><button type="button" class="vff-action" data-go="career">🚀 View Openings &amp; Apply</button>' +
            '<button type="button" class="vff-back" data-go="depts">← Back</button>'
          );
        } else {
          this.textBox("Please describe your issue:", "Type your issue here...", "support");
        }
      });
    }

    textBox(label, placeholder, kind) {
      this.bot(
        label +
        '<textarea class="vff-textarea" rows="3" placeholder="' + placeholder + '"></textarea>' +
        '<button type="button" class="vff-action" data-text="' + kind + '">Continue</button>' +
        '<button type="button" class="vff-back" data-go="depts">← Back</button>'
      );
      var ta = this.body.lastElementChild.querySelector("textarea");
      if (ta) ta.focus();
    }

    pickService(service) {
      this.user(service === "Other" ? "Other Service" : service);
      if (service === "Other") {
        this.later(function () { this.textBox("Please describe the service you need:", "Describe the service you need...", "other"); });
      } else {
        this.data.serviceType = service;
        this.collect();
      }
    }

    textDone(kind, btn) {
      var ta = btn.parentNode.querySelector("textarea");
      var text = ta ? ta.value.trim() : "";
      if (!text) {
        ta.style.borderColor = "#ef4444";
        ta.focus();
        return;
      }
      btn.disabled = true;
      this.user(text);
      if (kind === "support") {
        this.data.serviceType = "Support Request";
        this.data.issueDescription = text;
      } else {
        this.data.serviceType = "Other: " + text;
      }
      this.collect();
    }

    career() {
      this.user("View Openings & Apply");
      window.open(siteUrl(CAREERS_PATH), "_blank", "noopener");
      this.data.serviceType = "Career Interest";
      this.later(function () {
        this.bot("Great choice! To help our HR team connect with you about a role, please share a few details.");
        this.ask("firstName", "Please provide your <strong>Name</strong>.", "Enter your name...");
      });
    }

    collect() {
      this.later(function () {
        this.bot("Great! I'll need a few details to proceed.");
        this.ask("firstName", "Please provide your <strong>Name</strong>.", "Enter your name...");
      });
    }

    onInput(value) {
      this.user(value);
      this.lockInput();
      switch (this.step) {
        case "firstName":
          this.data.firstName = value;
          this.ask("email", "Thanks! Now your <strong>Email Address</strong>?", "Enter your email...");
          break;
        case "email":
          if (!isEmail(value)) {
            this.ask("email", "❌ Please enter a valid email address.", "Enter a valid email...");
            break;
          }
          this.data.email = value;
          this.ask("phone", "Please provide your <strong>Contact Number</strong> (with country code).", "e.g. +91 9876543210");
          break;
        case "phone":
          if (value.replace(/\D/g, "").length < 7) {
            this.ask("phone", "❌ Please enter a valid contact number.", "e.g. +91 9876543210");
            break;
          }
          this.data.phone = value;
          this.ask("company", "Finally, your <strong>Company Name</strong>?", "Enter company name...");
          break;
        case "company":
          this.data.company = value;
          this.later(this.review);
          break;
      }
    }

    review() {
      this.step = "review";
      var d = this.data;
      var service = esc(d.serviceType) +
        (d.issueDescription && d.serviceType === "Support Request" ? "<br><small>" + esc(d.issueDescription) + "</small>" : "");
      this.bot(
        "<strong>📋 Review your request</strong>" +
        '<div class="vff-review">' +
          '<div class="vff-row"><span>Name</span><span>' + esc(d.firstName) + "</span></div>" +
          '<div class="vff-row"><span>Email</span><span>' + esc(d.email) + "</span></div>" +
          '<div class="vff-row"><span>Contact</span><span>' + esc(d.phone) + "</span></div>" +
          '<div class="vff-row"><span>Company</span><span>' + esc(d.company) + "</span></div>" +
          '<div class="vff-row"><span>Department</span><span>' + cap(d.department) + "</span></div>" +
          '<div class="vff-row"><span>Service</span><span>' + service + "</span></div>" +
        "</div>" +
        '<button type="button" class="vff-send-final" data-go="submit">✅ Send Request</button>' +
        '<button type="button" class="vff-back" data-go="restart">← Start Over</button>'
      );
    }

    submit(btn) {
      if (this.busy) return;
      var self = this;
      this.busy = true;
      btn.disabled = true;
      btn.innerHTML = '<span class="vff-spin"></span>Sending...';

      fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(this.data)
      })
        .then(function (r) {
          var ct = r.headers.get("content-type") || "";
          if (ct.indexOf("application/json") === -1) throw new Error("Server returned " + r.status);
          return r.json();
        })
        .then(function (res) {
          if (!res.success) throw new Error(res.message || "Failed to send request");
          btn.remove();
          self.success();
        })
        .catch(function (err) {
          btn.disabled = false;
          btn.innerHTML = "✅ Send Request";
          self.failed(err.message);
        })
        .then(function () { self.busy = false; });
    }

    success() {
      var d = this.data;
      var title = { service: "Service Request Submitted!", support: "Support Ticket Created!", career: "Interest Registered!" }[d.department];
      var note = {
        service: "Our team will contact you within 24 hours.",
        support: "Ticket #SUP-" + Date.now().toString().slice(-6) + ". Our support team will reach out shortly.",
        career: "Thanks for your interest in joining Verifitech! Our HR team will review your details."
      }[d.department];
      this.bot(
        '<div class="vff-ok"><div style="font-size:28px">🎉</div><strong>' + title + "</strong><br>" +
        "We've sent your details to <strong>" + esc(d.recipientEmail) + "</strong>.<br><br>" + note + "</div>" +
        '<button type="button" class="vff-action" data-go="restart">🔄 New Request</button>'
      );
    }

    failed(msg) {
      var d = this.data;
      var subject = encodeURIComponent("New " + d.department + " request from " + d.firstName);
      var body = encodeURIComponent(
        "Name: " + d.firstName + "\nEmail: " + d.email + "\nPhone: " + d.phone +
        "\nCompany: " + d.company + "\nDepartment: " + d.department +
        "\nService: " + d.serviceType + "\nDescription: " + (d.issueDescription || "N/A")
      );
      this.bot(
        '<div class="vff-err">❌ <strong>Could not send:</strong> ' + esc(msg) + "</div>" +
        "You can send this request by email instead:" +
        '<br><a class="vff-action" href="mailto:' + d.recipientEmail + "?subject=" + subject + "&body=" + body + '">✉️ Email ' + esc(d.recipientEmail) + "</a>"
      );
    }

    // ---------- events ----------
    bind() {
      var self = this;

      this.chatBtn.addEventListener("click", function () { self.open(); });
      this.querySelector(".vff-close").addEventListener("click", function () { self.close(); });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && self.classList.contains("vff-open")) self.close();
      });

      // WhatsApp: add the page the visitor is on.
      this.querySelector(".vff-wa").addEventListener("click", function (e) {
        e.preventDefault();
        var msg = WHATSAPP_MESSAGE +
          (document.title ? "\n\nI am currently viewing: " + document.title + "\nURL: " + location.href : "");
        window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      });

      // Typed answers.
      this.querySelector(".vff-input-row").addEventListener("submit", function (e) {
        e.preventDefault();
        var v = self.input.value.trim();
        if (!v || self.input.disabled) return;
        self.input.value = "";
        self.onInput(v);
      });

      // Buttons inside the chat (one listener for all of them).
      this.body.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b || b.disabled) return;
        if (b.dataset.dept) {
          if (self.dept) return; // a department was already picked; use Back
          self.selectDept(b.dataset.dept);
        } else if (b.dataset.service) {
          if (self.data.serviceType || self.step !== "departments") return;
          self.step = "service";
          self.pickService(b.dataset.service);
        } else if (b.dataset.text) {
          self.textDone(b.dataset.text, b);
        } else if (b.dataset.go === "depts") {
          if (self.step === "review" || self.busy) return;
          self.user("Back");
          self.later(self.showDepartments);
        } else if (b.dataset.go === "career") {
          if (self.step !== "departments") return;
          self.step = "career";
          self.career();
        } else if (b.dataset.go === "submit") {
          self.submit(b);
        } else if (b.dataset.go === "restart") {
          if (self.busy) return;
          self.reset();
          self.started = true;
          self.later(self.showDepartments);
        }
      });
    }
  }

  customElements.define("site-floats", SiteFloats);

  // Add the element to the page if it isn't already there.
  function mount() {
    if (!document.querySelector("site-floats")) document.body.appendChild(document.createElement("site-floats"));
  }
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
