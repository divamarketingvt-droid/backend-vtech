/*
 * Verifitech — Christmas theme: large soft-teal snowflakes drifting down,
 * and a Santa cap on the "G" of the home page heading ("Global ...")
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
  function whenHeaderReady() {
    if (addCap()) return;
    if (document.readyState !== "loading") return; // page already parsed, no hero "G" here
    document.addEventListener("DOMContentLoaded", addCap);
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
      // About 8-10 flakes on a laptop screen, fewer on phones.
      var target = Math.max(5, Math.min(11, Math.round((W * H) / 150000)));
      while (flakes.length < target) flakes.push(makeFlake(true));
      flakes.length = target;
    }
    function makeFlake(anywhere) {
      var r = W < 600 ? Math.random() * 8 + 10 : Math.random() * 14 + 14; // radius in px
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
