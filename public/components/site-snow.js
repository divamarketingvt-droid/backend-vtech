/*
 * Verifitech — Christmas theme: large soft-teal snowflakes drifting down,
 * a Santa cap on the "G" of the home page heading ("Global ..."),
 * jingle bells hanging below the header logo, and a frosted snow-globe look
 * on the hero "AI" word and the "Book Free Demo" button
 * --------------------------------
 * Loaded automatically by site-header.js. Snow shows only from
 * 1 December to 26 December (visitor's local date) and switches itself
 * off from 27 December, every year, with no code change needed.
 *
 * Preview outside those dates by adding ?snow=1 to any page URL.
 */
(function () {
  var START = { month: 12, day: 1 };   // first day snow shows
  var END = { month: 12, day: 26 };    // last day snow shows

  function inSeason(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    var n = m * 100 + day;
    return n >= START.month * 100 + START.day && n <= END.month * 100 + END.day;
  }

  var forced = /[?&]snow=1\b/.test(location.search);
  if (!forced && !inSeason(new Date())) return;
  if (window.__vfSnow) return;
  window.__vfSnow = true;

  // Santa cap on the hero heading's "G" (same dates as the snow).
  // Classic Santa hat: red cone drooping to the right with a pom-pom on the
  // tip, and a straight fluffy white brim that sits on the letter.
  var CAP_SVG =
    '<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<defs>' +
    '<linearGradient id="vfcR" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#ff4d4d"/><stop offset=".55" stop-color="#d91f26"/><stop offset="1" stop-color="#9c0d15"/></linearGradient>' +
    '<linearGradient id="vfcW" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#ffffff"/><stop offset=".65" stop-color="#f1f4f7"/><stop offset="1" stop-color="#cfd6de"/></linearGradient>' +
    '<radialGradient id="vfcP" cx=".38" cy=".35" r=".72">' +
    '<stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#eef1f4"/><stop offset="1" stop-color="#c9d1d9"/></radialGradient>' +
    '</defs>' +
    // cone: up from the left of the brim, over the top, drooping down to the right
    '<path d="M14 76 C16 44 36 14 66 10 C90 7 106 22 108 44 C100 36 92 36 86 42 C92 52 98 64 104 76 Z" fill="url(#vfcR)"/>' +
    // shading on the drooping part and a soft highlight on the crown
    '<path d="M86 42 C92 52 98 64 104 76 L92 76 C88 62 84 52 78 44 C80 42 83 41 86 42 Z" fill="#7c0910" opacity=".28"/>' +
    '<path d="M28 56 C32 36 46 20 64 16 C52 24 40 38 34 58 Z" fill="#fff" opacity=".22"/>' +
    // fluffy brim
    '<rect x="6" y="68" width="108" height="24" rx="12" fill="url(#vfcW)"/>' +
    '<g fill="#fff" opacity=".9">' +
    '<circle cx="20" cy="74" r="5"/><circle cx="36" cy="72.5" r="5.5"/><circle cx="53" cy="72" r="5.5"/>' +
    '<circle cx="70" cy="72" r="5.5"/><circle cx="87" cy="72.5" r="5.5"/><circle cx="102" cy="74" r="5"/>' +
    '</g>' +
    // pom-pom
    '<circle cx="108" cy="46" r="11" fill="url(#vfcP)"/>' +
    '<circle cx="104.5" cy="42.5" r="3.5" fill="#fff"/>' +
    '</svg>';
  // Put the cap on the "G" of the home page hero heading ("Global ...").
  function findHeroG() {
    var h1s = document.querySelectorAll(".hero h1, h1");
    for (var i = 0; i < h1s.length; i++) {
      var h = h1s[i];
      if (!/^\s*Global\b/.test(h.textContent)) continue;
      var walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) {
        var idx = node.nodeValue.search(/\S/);
        if (idx >= 0) return node.nodeValue.charAt(idx) === "G" ? { node: node, idx: idx, h: h } : null;
      }
    }
    return null;
  }
  function addCap() {
    if (document.querySelector(".vf-santa-cap")) return true;
    var hit = findHeroG();
    if (!hit) return false;
    if (!document.getElementById("vf-santa-cap-style")) {
      var st = document.createElement("style");
      st.id = "vf-santa-cap-style";
      st.textContent =
        ".vf-capped{position:relative;display:inline-block;}" +
        ".vf-santa-cap{position:absolute;left:-0.12em;top:-0.42em;width:0.96em;height:0.8em;" +
        "transform:rotate(-12deg);transform-origin:50% 85%;pointer-events:none;z-index:2;filter:drop-shadow(0 3px 3px rgba(0,0,0,.18));}" +
        ".vf-santa-cap svg{width:100%;height:100%;display:block;}";
      document.head.appendChild(st);
    }
    // Split the text so only the "G" is wrapped; the heading text itself is unchanged.
    var gNode = hit.node.splitText(hit.idx);
    gNode.splitText(1);
    var wrap = document.createElement("span");
    wrap.className = "vf-capped";
    gNode.parentNode.insertBefore(wrap, gNode);
    wrap.appendChild(gNode);
    var cap = document.createElement("span");
    cap.className = "vf-santa-cap";
    cap.setAttribute("aria-hidden", "true");
    cap.innerHTML = CAP_SVG;
    wrap.appendChild(cap);
    return true;
  }
  // Two gold jingle bells with a red bow, hanging below the logo tagline
  // ("VerifyFirst BuildTrust").
  var BELL_BODY =
    '<path d="M0 0 C-9 0 -11 9 -11 17 C-11 23 -13 26 -15 28 L15 28 C13 26 11 23 11 17 C11 9 9 0 0 0 Z" fill="url(#vfbG)"/>' +
    '<path d="M-11.5 18 L11.5 18 L12 22 L-12 22 Z" fill="#b9820f" opacity=".55"/>' +             // engraved band
    '<circle cx="-6" cy="20" r="1" fill="#fff3c4"/><circle cx="0" cy="20" r="1" fill="#fff3c4"/><circle cx="6" cy="20" r="1" fill="#fff3c4"/>' +
    '<rect x="-16" y="27" width="32" height="4.5" rx="2.25" fill="url(#vfbRim)"/>' +              // rim
    '<path d="M-6 5 C-8 9 -8.5 13 -8.5 16" stroke="#fff" stroke-width="2.2" opacity=".75" fill="none" stroke-linecap="round"/>' + // shine
    '<circle cx="0" cy="-1" r="2.6" fill="none" stroke="#b9820f" stroke-width="1.6"/>';          // hanging loop
  var BELLS_SVG =
    '<svg viewBox="0 0 76 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<defs>' +
    '<linearGradient id="vfbG" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#fff1b8"/><stop offset=".35" stop-color="#f7cc4a"/><stop offset=".75" stop-color="#d99a1a"/><stop offset="1" stop-color="#a66d08"/></linearGradient>' +
    '<linearGradient id="vfbRim" x1="0" y1="0" x2="1" y2="0">' +
    '<stop offset="0" stop-color="#a66d08"/><stop offset=".4" stop-color="#f7cc4a"/><stop offset="1" stop-color="#a66d08"/></linearGradient>' +
    '<linearGradient id="vfbBow" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#ff4a52"/><stop offset="1" stop-color="#b3121b"/></linearGradient>' +
    '</defs>' +
    // ribbons down to the bells
    '<path d="M38 14 C34 24 30 30 26 36" stroke="#c91d25" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '<path d="M38 14 C42 26 46 34 50 40" stroke="#c91d25" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    // bells (each swings on its own when they jingle)
    '<g transform="translate(26 38)"><g class="vfb-bell vfb-l">' +
    '<circle cx="0" cy="33" r="3.4" fill="#8f5e06" class="vfb-clap"/>' + BELL_BODY + '</g></g>' +
    '<g transform="translate(50 42)"><g class="vfb-bell vfb-r">' +
    '<circle cx="0" cy="33" r="3.4" fill="#8f5e06" class="vfb-clap"/>' + BELL_BODY + '</g></g>' +
    // holly leaves behind the bow
    '<path d="M38 13 C30 5 20 6 14 10 C18 11 18 14 16 16 C20 15 22 17 22 20 C26 17 32 16 38 13 Z" fill="#1f8a43"/>' +
    '<path d="M38 13 C46 5 56 6 62 10 C58 11 58 14 60 16 C56 15 54 17 54 20 C50 17 44 16 38 13 Z" fill="#17733a"/>' +
    '<path d="M38 13 C30 11 22 12 17 12 M38 13 C46 11 54 12 59 12" stroke="#0f5a2c" stroke-width=".8" fill="none"/>' +
    // velvet bow
    '<path d="M38 13 C31 4 23 5 25 12 C27 17 34 16 38 13 Z" fill="url(#vfbBow)"/>' +
    '<path d="M38 13 C45 4 53 5 51 12 C49 17 42 16 38 13 Z" fill="url(#vfbBow)"/>' +
    // holly berries
    '<circle cx="34" cy="16" r="3" fill="#d4111b"/><circle cx="42" cy="16" r="3" fill="#d4111b"/><circle cx="38" cy="18.5" r="3" fill="#b80d16"/>' +
    '<circle cx="33" cy="15" r=".9" fill="#fff" opacity=".8"/><circle cx="41" cy="15" r=".9" fill="#fff" opacity=".8"/>' +
    // gold sparkles that twinkle when the bells ring
    '<path class="vfb-s vfb-s1" d="M8 40 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6 l4 -1.6 Z" fill="#f7cc4a"/>' +
    '<path class="vfb-s vfb-s2" d="M68 30 l1.3 3.2 l3.2 1.3 l-3.2 1.3 l-1.3 3.2 l-1.3 -3.2 l-3.2 -1.3 l3.2 -1.3 Z" fill="#f7cc4a"/>' +
    '<path class="vfb-s vfb-s3" d="M66 64 l1.1 2.7 l2.7 1.1 l-2.7 1.1 l-1.1 2.7 l-1.1 -2.7 l-2.7 -1.1 l2.7 -1.1 Z" fill="#ffe27a"/>' +
    '</svg>';
  function addBells() {
    var brand = document.querySelector("site-header .navbar-brand");
    if (!brand) return false;
    if (brand.querySelector(".vf-bells")) return true;
    if (!document.getElementById("vf-bells-style")) {
      var st = document.createElement("style");
      st.id = "vf-bells-style";
      st.textContent =
        "site-header .navbar-brand{position:relative;}" +
        ".vf-bells{position:absolute;left:calc(79% - 21px);top:61%;width:42px;height:44px;pointer-events:none;z-index:2;" +
        "transform-origin:50% 12%;animation:vfJingle 4.5s ease-in-out infinite;" +
        "filter:drop-shadow(0 2px 2px rgba(0,0,0,.22));}" +
        ".vf-bells svg{width:100%;height:100%;display:block;overflow:visible;}" +
        // gentle sway, then a quick jingle every few seconds
        "@keyframes vfJingle{0%,62%,100%{transform:rotate(0)}12%{transform:rotate(-4deg)}30%{transform:rotate(4deg)}46%{transform:rotate(-2deg)}" +
        "70%{transform:rotate(-12deg)}76%{transform:rotate(10deg)}82%{transform:rotate(-7deg)}88%{transform:rotate(4deg)}94%{transform:rotate(-1deg)}}" +
        ".vfb-bell{transform-box:fill-box;transform-origin:50% 0;}" +
        ".vfb-l{animation:vfBellL 4.5s ease-in-out infinite;}.vfb-r{animation:vfBellR 4.5s ease-in-out infinite;}" +
        "@keyframes vfBellL{0%,66%,100%{transform:rotate(0)}72%{transform:rotate(16deg)}78%{transform:rotate(-12deg)}84%{transform:rotate(8deg)}90%{transform:rotate(-3deg)}}" +
        "@keyframes vfBellR{0%,66%,100%{transform:rotate(0)}72%{transform:rotate(-14deg)}78%{transform:rotate(12deg)}84%{transform:rotate(-7deg)}90%{transform:rotate(3deg)}}" +
        ".vfb-s{transform-box:fill-box;transform-origin:50% 50%;opacity:0;animation:vfSpark 4.5s ease-in-out infinite;}" +
        ".vfb-s2{animation-delay:.15s}.vfb-s3{animation-delay:.3s}" +
        "@keyframes vfSpark{0%,64%,100%{opacity:0;transform:scale(.3) rotate(0)}74%{opacity:1;transform:scale(1.1) rotate(45deg)}88%{opacity:0;transform:scale(.4) rotate(90deg)}}" +
        "@media (max-width:991px){.vf-bells{left:calc(79% - 16px);top:61%;width:32px;height:34px;}}" +
        "@media (prefers-reduced-motion: reduce){.vf-bells,.vfb-bell,.vfb-s{animation:none;}.vfb-s{opacity:.8;transform:none;}}";
      document.head.appendChild(st);
    }
    var bells = document.createElement("span");
    bells.className = "vf-bells";
    bells.setAttribute("aria-hidden", "true");
    bells.innerHTML = BELLS_SVG;
    brand.appendChild(bells);
    return true;
  }

  // ---- Frosted snow globe on the "AI" word and the "Book Free Demo" button (home page hero) ----
  // "AI" sits inside a frosted glass bubble with snow slowly falling inside;
  // the button becomes frosted glass with teal text and gentle falling snow.
  function decorateHero() {
    if (document.getElementById("vf-hero-xmas-style")) return;
    var hero = document.querySelector(".hero");
    if (!hero) return;
    var ai = hero.querySelector("h1 .highlight");
    var btn = null;
    hero.querySelectorAll("a.btn").forEach(function (a) {
      if (!btn && /book.*demo/i.test(a.textContent)) btn = a;
    });
    if (!ai && !btn) return;

    var SNOW_BG =
      "radial-gradient(circle,#fff 1.6px,transparent 2.2px) 3px 4px/14px 13px," +
      "radial-gradient(circle,#c9eeee 1.2px,transparent 1.8px) 9px 1px/19px 17px";
    var st = document.createElement("style");
    st.id = "vf-hero-xmas-style";
    st.textContent =
      // "AI" globe
      ".hero h1 .vf-globe{padding:0 .14em;border-radius:.3em;overflow:hidden;vertical-align:baseline;" +
      "background:linear-gradient(160deg,rgba(255,255,255,.88),rgba(220,246,246,.55));" +
      "border:2px solid rgba(255,255,255,.95);box-shadow:inset 0 0 12px rgba(26,194,193,.25),0 8px 20px rgba(26,194,193,.2);}" +
      ".hero h1 .vf-globe::after{display:none !important;}" +
      ".vf-globe .vf-gsnow{position:absolute;inset:0;pointer-events:none;background:" + SNOW_BG + ";" +
      "animation:vfGlobeSnow 9s linear infinite;}" +
      "@keyframes vfGlobeSnow{from{background-position:3px 4px,9px 1px}to{background-position:3px 108px,9px 137px}}" +
      ".vf-globe .vf-gloss{position:absolute;left:8%;top:6%;width:40%;height:22%;border-radius:50%;" +
      "background:rgba(255,255,255,.75);filter:blur(2px);pointer-events:none;animation:vfGloss 4s ease-in-out infinite;}" +
      "@keyframes vfGloss{0%,100%{opacity:.55}50%{opacity:.95}}" +
      // button globe
      ".hero a.vf-xmas-btn{position:relative;overflow:hidden;" +
      "background:linear-gradient(160deg,rgba(255,255,255,.96),rgba(214,245,245,.88)) !important;color:#0f8f8e !important;" +
      "border:2px solid #fff !important;box-shadow:inset 0 0 14px rgba(26,194,193,.3),0 8px 20px rgba(26,194,193,.25) !important;}" +
      ".hero a.vf-xmas-btn:hover{color:#0b7d7c !important;" +
      "box-shadow:inset 0 0 18px rgba(26,194,193,.4),0 12px 26px rgba(26,194,193,.35) !important;}" +
      ".vf-xmas-btn .vf-bsnow{position:absolute;inset:0;pointer-events:none;opacity:.4;" +
      "background:radial-gradient(circle,#1ac2c1 1.2px,transparent 1.8px) 4px 6px/22px 15px;animation:vfBtnSnow 6s linear infinite;}" +
      "@keyframes vfBtnSnow{from{background-position:4px 6px}to{background-position:4px 66px}}" +
      ".vf-xmas-btn .vf-btext{position:relative;}" +
      "@media (prefers-reduced-motion: reduce){.vf-globe .vf-gsnow,.vf-globe .vf-gloss,.vf-xmas-btn .vf-bsnow{animation:none;}}";
    document.head.appendChild(st);

    function piece(cls) {
      var el = document.createElement("span");
      el.className = cls; el.setAttribute("aria-hidden", "true");
      return el;
    }
    if (ai) {
      ai.classList.add("vf-globe");
      ai.appendChild(piece("vf-gsnow"));
      ai.appendChild(piece("vf-gloss"));
    }
    if (btn) {
      btn.classList.add("vf-xmas-btn");
      // wrap the existing text so it sits above the snow; add a snowflake in front
      var text = document.createElement("span");
      text.className = "vf-btext";
      while (btn.firstChild) text.appendChild(btn.firstChild);
      text.insertBefore(document.createTextNode("\u2744 "), text.firstChild);
      btn.appendChild(piece("vf-bsnow"));
      btn.appendChild(text);
    }
  }

  function whenHeaderReady() {
    // Cap on the hero "G".
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () { addCap(); decorateHero(); });
    } else { addCap(); decorateHero(); }
    // Bells under the logo; the header may render a moment later.
    if (!addBells()) {
      var mo = new MutationObserver(function () { if (addBells()) mo.disconnect(); });
      mo.observe(document.documentElement, { childList: true, subtree: true });
      setTimeout(function () { mo.disconnect(); }, 10000);
    }
  }

  if (document.body) whenHeaderReady();
  else document.addEventListener("DOMContentLoaded", whenHeaderReady);

  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function start() {
    var canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000;";
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");

    // Brand teal, kept soft so text underneath stays readable.
    var COLOR = "26,194,193";

    var W, H, dpr, flakes = [];
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // About 12 flakes on a laptop screen, fewer on phones.
      var target = Math.max(6, Math.min(14, Math.round((W * H) / 110000)));
      while (flakes.length < target) flakes.push(makeFlake(true));
      flakes.length = target;
    }
    function makeFlake(anywhere) {
      var r = W < 600 ? Math.random() * 4 + 7 : Math.random() * 6 + 9; // medium size, radius in px
      return {
        x: Math.random() * W,
        y: anywhere ? Math.random() * H : -r * 2,
        r: r,
        vy: Math.random() * 0.25 + 0.25,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.006 + 0.003,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.004,
        o: Math.random() * 0.2 + 0.35
      };
    }

    // Six-armed crystal snowflake with two sets of side branches.
    function snowflake(f) {
      var r = f.r;
      ctx.save();
      ctx.translate(f.x, f.y); ctx.rotate(f.rot);
      ctx.strokeStyle = "rgba(" + COLOR + "," + f.o + ")";
      ctx.lineWidth = Math.max(1.4, r / 9);
      ctx.lineCap = "round";
      ctx.beginPath();
      for (var i = 0; i < 6; i++) {
        ctx.moveTo(0, 0); ctx.lineTo(0, -r);
        ctx.moveTo(0, -r * 0.38); ctx.lineTo(-r * 0.24, -r * 0.6);
        ctx.moveTo(0, -r * 0.38); ctx.lineTo(r * 0.24, -r * 0.6);
        ctx.moveTo(0, -r * 0.66); ctx.lineTo(-r * 0.17, -r * 0.83);
        ctx.moveTo(0, -r * 0.66); ctx.lineTo(r * 0.17, -r * 0.83);
        ctx.rotate(Math.PI / 3);
      }
      ctx.stroke();
      ctx.restore();
    }

    var running = true, last = 0;
    function frame(t) {
      if (!running) return;
      var dt = last ? Math.min((t - last) / 16.67, 3) : 1;
      last = t;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.sway += f.swaySpeed * dt;
        f.y += f.vy * dt;
        f.x += Math.sin(f.sway) * 0.3 * dt;
        f.rot += f.vr * dt;
        if (f.y > H + f.r * 2) { flakes[i] = makeFlake(false); continue; }
        snowflake(f);
      }
      requestAnimationFrame(frame);
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { running = false; }
      else if (!running) { running = true; last = 0; requestAnimationFrame(frame); }
    });
    window.addEventListener("resize", resize);
    resize();
    requestAnimationFrame(frame);
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
