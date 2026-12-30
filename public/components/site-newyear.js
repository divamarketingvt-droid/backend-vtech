/*
 * Verifitech — New Year theme: Happy New Year tag, confetti and fireworks
 * --------------------------------------------------------
 *  - A gold "Happy New Year" tag hanging below the header, under the logo
 *  - A short confetti shower when the page opens, then a light drizzle
 *  - Fireworks: a short opening show, then a single rocket every few seconds
 *  - A gold arrow cursor, a lit sparkler over links and buttons, and a small
 *    trail of gold sparks (mouse users only; touch screens are unaffected)
 *
 * Loaded automatically by site-header.js from 27 December to 7 January
 * (visitor's local date) and switches itself off afterwards, every year,
 * with no code change needed.
 *
 * Preview on any other date by adding ?newyear=1 to a page URL.
 * Visitors who prefer reduced motion get the tag without animation, and no confetti or fireworks.
 */
(function () {
  if (window.__vfNewYear) return;
  window.__vfNewYear = true;

  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  // bulbs: the original first set of colours (the white bulb is now green)
  var COLORS = ["#f6c945", "#1ac2c1", "#22c55e", "#ff8a65", "#7ee8e6", "#ffd978"];

  // colours for the confetti
  var SPARK = ["#ffc400", "#00bfbd", "#ff3d5a", "#a855f7", "#22c55e", "#3b82f6", "#ff8a00", "#ec4899", "#14b8a6", "#facc15"];

  /* ---------------- "Happy New Year" tag under the logo ---------------- */
  // A small gold tag hanging from the bottom of the header, lined up under the logo.
  var TAG_CSS =
    ".vf-ny-tag{position:absolute;top:100%;z-index:4;pointer-events:none;white-space:nowrap;" +
    "font:800 11px/1 'Inter',sans-serif;letter-spacing:1.2px;text-transform:uppercase;color:#4a3300;" +
    "padding:5px 12px 6px;border-radius:0 0 10px 10px;overflow:hidden;" +
    "background:linear-gradient(180deg,#ffd75a,#e8ae1c);box-shadow:0 4px 12px rgba(201,138,0,.35);" +
    "transform-origin:50% 0;animation:vfTagIn .8s cubic-bezier(.2,.9,.25,1.2) both;}" +
    ".vf-ny-tag b{font-weight:900;color:#2b1d00;}" +
    // light sweeping across the tag now and then
    ".vf-ny-tag::after{content:'';position:absolute;top:0;bottom:0;left:-40%;width:30%;transform:skewX(-20deg);" +
    "background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.75),rgba(255,255,255,0));animation:vfTagShine 4.5s ease-in-out 1s infinite;}" +
    "@keyframes vfTagIn{from{transform:scaleY(0);opacity:0}to{transform:none;opacity:1}}" +
    "@keyframes vfTagShine{0%,60%{left:-40%}100%{left:130%}}" +
    "@media (max-width:575.98px){.vf-ny-tag{font-size:9.5px;padding:4px 9px 5px;letter-spacing:1px}}" +
    ".navbar:has(.navbar-collapse.show) .vf-ny-tag,.navbar:has(.navbar-collapse.collapsing) .vf-ny-tag{display:none}" +
    "@media (prefers-reduced-motion: reduce){.vf-ny-tag,.vf-ny-tag::after{animation:none}}" +
    "@media print{.vf-ny-tag,.vf-confetti{display:none!important}}";

  function addStyle(id, css) {
    if (document.getElementById(id)) return;
    var st = document.createElement("style");
    st.id = id;
    st.textContent = css;
    document.head.appendChild(st);
  }

  function placeTag(nav) {
    var logo = nav.querySelector(".navbar-brand img") || nav.querySelector(".navbar-brand");
    if (!logo) return;
    var tag = nav.querySelector(".vf-ny-tag");
    if (!tag) {
      tag = document.createElement("div");
      tag.className = "vf-ny-tag";
      tag.setAttribute("aria-hidden", "true");
      var d = new Date();
      tag.innerHTML = "Happy New Year <b>" + (d.getMonth() === 11 ? d.getFullYear() + 1 : d.getFullYear()) + "</b>";
      nav.appendChild(tag);
    }
    var hr = nav.getBoundingClientRect(), lr = logo.getBoundingClientRect();
    tag.style.left = Math.max(8, lr.left - hr.left + 6) + "px";
  }

  function addLights() {
    var nav = document.querySelector("site-header .navbar") || document.querySelector("nav.navbar.fixed-top");
    if (!nav) return false;
    addStyle("vf-tag-style", TAG_CSS);
    placeTag(nav);
    var logo = nav.querySelector(".navbar-brand img");
    if (logo && !logo.complete) logo.addEventListener("load", function () { placeTag(nav); });
    var t;
    window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(function () { placeTag(nav); }, 200); });
    return true;
  }

  function whenHeaderReady() {
    if (addLights()) return;
    var mo = new MutationObserver(function () { if (addLights()) mo.disconnect(); });
    mo.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 10000);
  }
  if (document.readyState !== "loading") whenHeaderReady();
  else document.addEventListener("DOMContentLoaded", whenHeaderReady);

  /* ---------------- "Happy New Year" pop-up at the bottom ---------------- */
  // Slides up a few seconds after the page loads (after the cookie banner is answered).
  // Once a visitor closes it, it stays closed for the rest of the season.
  var NY_YEAR = new Date().getMonth() === 11 ? new Date().getFullYear() + 1 : new Date().getFullYear();
  // closing it hides it for this visit only (browser tab session); it shows again on the next visit
  var POP_KEY = "vf_ny_pop_closed_" + NY_YEAR;

  var POP_CSS =
    // bottom-left, sitting just above the round cookie-settings button in that corner
    ".vf-ny-pop{position:fixed;left:24px;bottom:96px;z-index:10001;width:min(460px,calc(100% - 24px));" +
    "transform:translate(0,40px) scale(.96);transform-origin:0 100%;opacity:0;transition:transform .7s cubic-bezier(.2,.9,.25,1.15),opacity .5s ease;" +
    "font-family:'Inter',sans-serif;border-radius:22px;overflow:hidden;color:#fff;" +
    "background:radial-gradient(120% 140% at 0% 0%,#14363f 0%,#0b1d2a 55%,#081420 100%);" +
    "box-shadow:0 24px 60px rgba(8,20,32,.45),0 0 0 1px rgba(246,201,69,.35) inset;}" +
    ".vf-ny-pop.vf-show{transform:none;opacity:1;}" +
    ".vf-ny-pop .vf-ny-in{position:relative;padding:22px 24px 20px;display:flex;gap:18px;align-items:center;}" +
    ".vf-ny-year{flex:0 0 auto;font-weight:900;font-size:46px;line-height:1;letter-spacing:-1px;" +
    "background:linear-gradient(100deg,#b8860b 0%,#f6c945 25%,#fff3c4 45%,#f6c945 60%,#c9961a 100%);background-size:220% 100%;" +
    "-webkit-background-clip:text;background-clip:text;color:transparent;animation:vfShine 3.2s linear infinite;}" +
    "@keyframes vfShine{from{background-position:120% 0}to{background-position:-120% 0}}" +
    ".vf-ny-txt{flex:1;min-width:0;}" +
    ".vf-ny-kick{font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#f6c945;margin:0 0 4px;}" +
    ".vf-ny-title{font-size:19px;font-weight:800;margin:0 0 4px;color:#fff;line-height:1.25;}" +
    ".vf-ny-sub{font-size:13.5px;line-height:1.45;color:#b9c7d3;margin:0;}" +
    ".vf-ny-x{position:absolute;top:10px;right:12px;width:30px;height:30px;border:0;border-radius:50%;cursor:pointer;" +
    "background:rgba(255,255,255,.08);color:#cfd9e2;font-size:18px;line-height:30px;text-align:center;padding:0;z-index:2;}" +
    ".vf-ny-x:hover{background:rgba(255,255,255,.18);color:#fff;}" +
    ".vf-ny-x:focus-visible{outline:2px solid #f6c945;outline-offset:2px;}" +
    // falling confetti inside the card
    ".vf-ny-conf{position:absolute;inset:0;pointer-events:none;overflow:hidden;}" +
    ".vf-ny-conf i{position:absolute;top:-12px;width:6px;height:10px;border-radius:2px;opacity:.5;animation:vfConf linear infinite;}" +
    "@keyframes vfConf{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(190px) rotate(540deg)}}" +
    // gold top edge
    ".vf-ny-pop::before{content:'';position:absolute;left:0;right:0;top:0;height:3px;" +
    "background:linear-gradient(90deg,#1ac2c1,#f6c945,#ff8a65,#f6c945,#1ac2c1);}" +
    "@media (max-width:575.98px){.vf-ny-pop{left:12px;bottom:12px;border-radius:18px}.vf-ny-pop .vf-ny-in{padding:18px 16px 16px;gap:12px}" +
    ".vf-ny-year{font-size:34px}.vf-ny-title{font-size:16px;padding-right:22px}.vf-ny-sub{font-size:12.5px}}" +
    "@media (prefers-reduced-motion: reduce){.vf-ny-pop{transition:opacity .3s ease}.vf-ny-year,.vf-ny-conf i{animation:none}.vf-ny-conf{display:none}}" +
    "@media print{.vf-ny-pop{display:none!important}}";

  function closedBefore() { try { return sessionStorage.getItem(POP_KEY) === "1"; } catch (e) { return false; } }

  function showPopup() {
    if (closedBefore() || document.querySelector(".vf-ny-pop")) return;
    addStyle("vf-ny-pop-style", POP_CSS);
    var pop = document.createElement("div");
    pop.className = "vf-ny-pop";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", "Happy New Year " + NY_YEAR + " from Verifitech");
    var conf = "";
    for (var i = 0; i < 18; i++) {
      conf += '<i style="left:' + (3 + i * 5.4).toFixed(1) + '%;background:' + COLORS[i % COLORS.length] +
        ';animation-duration:' + (2.6 + (i % 5) * 0.55).toFixed(2) + 's;animation-delay:-' + ((i * 0.41) % 3).toFixed(2) + 's"></i>';
    }
    pop.innerHTML =
      '<div class="vf-ny-conf" aria-hidden="true">' + conf + '</div>' +
      '<button type="button" class="vf-ny-x" aria-label="Close">&times;</button>' +
      '<div class="vf-ny-in">' +
        '<div class="vf-ny-year" aria-hidden="true">' + NY_YEAR + '</div>' +
        '<div class="vf-ny-txt">' +
          '<p class="vf-ny-kick">Happy New Year</p>' +
          '<p class="vf-ny-title">Here\'s to a year of trusted hires</p>' +
          '<p class="vf-ny-sub">Thank you for being with Verifitech. Wishing you a safe, successful ' + NY_YEAR + ' with faster, compliant background verification.</p>' +
        '</div>' +
      '</div>';
    document.body.appendChild(pop);

    function close() {
      try { sessionStorage.setItem(POP_KEY, "1"); } catch (e) {}
      pop.classList.remove("vf-show");
      setTimeout(function () { pop.remove(); }, 700);
      document.removeEventListener("keydown", onKey);
    }
    function onKey(e) { if (e.key === "Escape") close(); }
    pop.querySelector(".vf-ny-x").addEventListener("click", close);
    document.addEventListener("keydown", onKey);

    requestAnimationFrame(function () { requestAnimationFrame(function () { pop.classList.add("vf-show"); }); });
    // celebrate the moment it appears
    if (window.__vfBurst) {
      setTimeout(function () {
        var r = pop.getBoundingClientRect();
        window.__vfBurst(r.left + r.width * 0.2, r.top - 40);
        setTimeout(function () { window.__vfBurst(r.left + r.width * 0.8, r.top - 60); }, 260);
      }, 450);
    }
  }


  function schedulePopup() {
    if (closedBefore()) return;
    var start = Date.now();
    (function wait() {
      var banner = document.getElementById("cookieBanner");
      var cookieOpen = banner && banner.classList.contains("active");
      // wait for the cookie banner (it opens ~2 s after load) to be answered first
      if (cookieOpen || Date.now() - start < 2500) return setTimeout(wait, 400);
      showPopup();
    })();
  }
  // start once the page's HTML is ready (no need to wait for every image)
  if (document.readyState !== "loading") schedulePopup();
  else document.addEventListener("DOMContentLoaded", schedulePopup);

  /* ---------------- New Year cursor ---------------- */
  // Real CSS cursors, so there is no lag; text boxes keep their normal typing cursor.
  function cursorUrl(svg, x, y, fallback) {
    return "url(\"data:image/svg+xml," + encodeURIComponent(svg) + "\") " + x + " " + y + "," + fallback;
  }
  var SVG_OPEN = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">';
  var ARROW = SVG_OPEN +
    '<path d="M2 2L2 21L7 16.5L10.5 24L14 22.4L10.6 15.2L17 15Z" fill="#f6c945" stroke="#4a3300" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<path d="M24 15L25.8 20.2L31 22L25.8 23.8L24 29L22.2 23.8L17 22L22.2 20.2Z" fill="#ffd75a" stroke="#8a5a00" stroke-width="1" stroke-linejoin="round"/></svg>';
  // the lit end of the sparkler (9,9) is the point that clicks
  var SPARKLER = SVG_OPEN +
    '<path d="M11 11L29 29" stroke="#4a3300" stroke-width="3.4" stroke-linecap="round"/>' +
    '<path d="M11 11L29 29" stroke="#c9ced6" stroke-width="1.6" stroke-linecap="round"/>' +
    '<g stroke-linecap="round" stroke-width="2"><path d="M9 1V4M9 14V17M1 9H4M14 9H17" stroke="#e08a00"/>' +
    '<path d="M3.3 3.3L5.4 5.4M14.7 3.3L12.6 5.4M3.3 14.7L5.4 12.6" stroke="#ff3d5a"/></g>' +
    '<circle cx="9" cy="9" r="3.6" fill="#ffd75a" stroke="#8a5a00"/><circle cx="9" cy="9" r="1.4" fill="#fff"/></svg>';
  addStyle("vf-ny-cursor-style",
    "@media (hover:hover) and (pointer:fine){" +
    "html,body{cursor:" + cursorUrl(ARROW, 2, 2, "auto") + "}" +
    "a[href],a[href] *,button:not(:disabled),button:not(:disabled) *,[role=button],[role=button] *,summary,select:not(:disabled),label[for]," +
    "input[type=submit]:not(:disabled),input[type=button]:not(:disabled),input[type=checkbox]:not(:disabled),input[type=radio]:not(:disabled)" +
    "{cursor:" + cursorUrl(SPARKLER, 9, 9, "pointer") + " !important}}");

  if (reduced) return;   // no confetti for visitors who prefer reduced motion

  /* ---------------- Confetti ---------------- */
  // A short confetti shower when the page opens, then a light, slow drizzle of a few pieces.
  // Time-based, so speed is the same on any device; pauses when the tab is hidden.
  function startConfetti() {
    var cv = document.createElement("canvas");
    cv.className = "vf-confetti";
    cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1040;";
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0;
    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    var CONF = SPARK, bits = [];
    var mobile = function () { return W < 768; };

    function piece(x, y, vx, vy) {
      var w = 5 + Math.random() * 5;
      return { x: x, y: y, vx: vx, vy: vy, w: w, h: w * (0.4 + Math.random() * 0.3),
               rot: Math.random() * 6.283, vr: (Math.random() - 0.5) * 6,       // spin, radians per second
               flip: Math.random() * 6.283, vf: 4 + Math.random() * 6,          // the 3-D tumble
               sway: Math.random() * 6.283, c: CONF[(Math.random() * CONF.length) | 0],
               round: Math.random() < 0.2, life: 1 };
    }
    // falling from above the top edge
    function drop(n) {
      for (var i = 0; i < n; i++) bits.push(piece(Math.random() * W, -10 - Math.random() * H * 0.4, (Math.random() - 0.5) * 30, 40 + Math.random() * 50));
    }
    // a pop from one point (used by the New Year pop-up)
    function pop(x, y) {
      var n = mobile() ? 28 : 45;
      for (var i = 0; i < n; i++) {
        var a = -Math.PI / 2 + (Math.random() - 0.5) * 1.9, v = 160 + Math.random() * 200;
        bits.push(piece(x, y, Math.cos(a) * v, Math.sin(a) * v));
      }
    }
    window.__vfBurst = function (x, y) { if (running) pop(x, y); };

    /* ---- Fireworks (drawn on the same canvas) ---- */
    var rockets = [], sparks = [];
    var OPENING = 7;                                          // rockets in the opening show
    var launched = 0, nextRocket = 0.6;                       // seconds until the next launch
    function launch() {
      var x = W * (0.12 + Math.random() * 0.76), top = H * (0.16 + Math.random() * 0.28);
      var rise = 1 + Math.random() * 0.3;                     // seconds to reach the top
      rockets.push({ x: x, y: H + 10, x0: x, dx: (Math.random() - 0.5) * 80, top: top, t: 0, rise: rise,
                     c: SPARK[(Math.random() * SPARK.length) | 0] });
    }
    function explode(x, y, c) {
      var n = mobile() ? 36 : 64, size = mobile() ? 170 : 270;
      var c2 = SPARK[(Math.random() * SPARK.length) | 0], ring = Math.random() < 0.3;
      for (var i = 0; i < n; i++) {
        var a = (i / n) * 6.283 + Math.random() * 0.1;
        var v = size * (ring ? 0.95 + Math.random() * 0.1 : 0.25 + Math.random() * 0.85);
        sparks.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: i % 3 ? c : c2,
                      age: 0, life: 1.2 + Math.random() * 0.7 });
      }
    }
    function fireworks(dt) {
      // no launches while the cookie banner covers the page; the show carries on once it is answered
      var banner = document.getElementById("cookieBanner");
      if (!(banner && banner.classList.contains("active"))) nextRocket -= dt;
      if (nextRocket <= 0) {
        launch(); launched++;
        nextRocket = launched < OPENING ? 0.5 + Math.random() * 0.6 : 5 + Math.random() * 4;
      }
      var i;
      ctx.save();
      ctx.lineCap = "round";
      for (i = rockets.length - 1; i >= 0; i--) {
        var r = rockets[i], px = r.x, py = r.y;
        r.t += dt;
        var k = Math.min(r.t / r.rise, 1), e = 1 - (1 - k) * (1 - k);   // slows down near the top
        r.x = r.x0 + r.dx * e; r.y = H + 10 + (r.top - H - 10) * e;
        ctx.globalAlpha = 0.9; ctx.strokeStyle = r.c; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(px - (r.x - px) * 2, py - (r.y - py) * 2); ctx.lineTo(r.x, r.y); ctx.stroke();
        if (k === 1) { rockets.splice(i, 1); explode(r.x, r.y, r.c); }
      }
      var slow = Math.pow(0.16, dt);
      for (i = sparks.length - 1; i >= 0; i--) {
        var s = sparks[i];
        s.age += dt;
        if (s.age >= s.life) { sparks.splice(i, 1); continue; }
        s.vx *= slow; s.vy = s.vy * slow + 70 * dt;
        s.x += s.vx * dt; s.y += s.vy * dt;
        var left = 1 - s.age / s.life;
        ctx.globalAlpha = Math.min(1, left * 1.6); ctx.strokeStyle = s.c; ctx.lineWidth = 1 + 1.8 * left;
        ctx.beginPath(); ctx.moveTo(s.x - s.vx * 0.09, s.y - s.vy * 0.09); ctx.lineTo(s.x, s.y); ctx.stroke();
      }
      ctx.restore();
    }

    // gold sparks trailing behind the mouse
    var mx = null, my = 0, GOLD = ["#ffc400", "#e8ae1c", "#ff8a00"];
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse" || !running) return;
      if (mx !== null && Math.abs(e.clientX - mx) + Math.abs(e.clientY - my) < 16) return;   // one step per 16px moved
      mx = e.clientX; my = e.clientY;
      if (sparks.length > 500) return;
      for (var i = 0; i < 2; i++) {
        var a = Math.random() * 6.283, v = 25 + Math.random() * 45;
        sparks.push({ x: mx, y: my, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: GOLD[(Math.random() * 3) | 0],
                      age: 0, life: 0.4 + Math.random() * 0.35 });
      }
    }, { passive: true });

    var running = true, last = 0, drizzle = 0;
    drop(mobile() ? 45 : 90);                                 // the opening shower
    function frame(t) {
      if (!running) return;
      var dt = last ? Math.min((t - last) / 1000, 0.05) : 0.016;
      last = t;
      // light drizzle: keep only a few pieces in the air
      drizzle += dt;
      var keep = mobile() ? 10 : 18;
      if (drizzle > 0.35 && bits.length < keep) { drizzle = 0; bits.push(piece(Math.random() * W, -12, (Math.random() - 0.5) * 20, 35 + Math.random() * 30)); }

      ctx.clearRect(0, 0, W, H);
      fireworks(dt);
      var drag = Math.pow(0.35, dt);
      for (var i = bits.length - 1; i >= 0; i--) {
        var b = bits[i];
        b.vx *= drag;
        b.vy = b.vy * drag + 140 * dt;                        // gravity, held back by air
        if (b.vy > 75) b.vy = 75;                             // slow, floaty fall
        b.sway += dt * 2;
        b.x += (b.vx + Math.sin(b.sway) * 18) * dt;
        b.y += b.vy * dt;
        b.rot += b.vr * dt; b.flip += b.vf * dt;
        if (b.y > H + 20) { bits.splice(i, 1); continue; }
        ctx.save();
        ctx.translate(b.x, b.y); ctx.rotate(b.rot); ctx.scale(1, Math.cos(b.flip));
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = b.c;
        if (b.round) { ctx.beginPath(); ctx.arc(0, 0, b.h * 0.8, 0, 6.283); ctx.fill(); }
        else ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.restore();
      }
      requestAnimationFrame(frame);
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { running = false; }
      else if (!running) { running = true; last = 0; requestAnimationFrame(frame); }
    });
    requestAnimationFrame(frame);
  }

  if (document.readyState === "complete") startConfetti();
  else window.addEventListener("load", startConfetti);
})();
