/* =========================================================
   SITE-WIDE PRELOADER
   ---------------------------------------------------------
   Adds a Verifitech-logo loading screen to every HTML page the
   server sends — without editing the HTML files themselves.

   - Shown instantly, fades out as soon as the page content is ready
     (at least 0.4 s so it doesn't flash, 2.5 s at the most).
   - Pages that already have their own preloader (id="vtPreloader",
     e.g. /resources/blog which waits for its articles) are left alone.
   - Turn it off for a page by adding  data-no-preloader  to <body>,
     or for the whole site with PRELOADER=false in .env.
========================================================= */

const fs = require("fs");
const path = require("path");

const LOGO = "/assets/logos/verifitech-logo.svg";

const SNIPPET = `
<!-- Site preloader (added by the server: blog/preloader.js) -->
<div id="vtPreloader" role="status" aria-live="polite" aria-label="Loading page">
  <img src="${LOGO}" alt="Verifitech logo" width="190" height="107" class="vt-pre-logo">
  <div class="vt-pre-bar"><span></span></div>
</div>
<style>
  #vtPreloader{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;
    background:radial-gradient(circle at 50% 40%,#e0f7f7 0%,#fff 60%);transition:opacity .4s ease,visibility .4s ease}
  #vtPreloader.vt-hide{opacity:0;visibility:hidden;pointer-events:none}
  #vtPreloader .vt-pre-logo{width:190px;max-width:60vw;height:auto;animation:vtPulse 1.6s ease-in-out infinite}
  #vtPreloader .vt-pre-bar{width:170px;max-width:50vw;height:4px;border-radius:4px;background:rgba(26,194,193,.18);overflow:hidden}
  #vtPreloader .vt-pre-bar span{display:block;width:40%;height:100%;border-radius:4px;background:#1ac2c1;animation:vtSlide 1.1s ease-in-out infinite}
  @keyframes vtPulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.04);opacity:.85}}
  @keyframes vtSlide{0%{transform:translateX(-100%)}100%{transform:translateX(260%)}}
  @media (prefers-reduced-motion:reduce){#vtPreloader .vt-pre-logo,#vtPreloader .vt-pre-bar span{animation:none}}
  @media print{#vtPreloader{display:none}}
</style>
<noscript><style>#vtPreloader{display:none}</style></noscript>
<script>
(function(){
  var done=false;
  function hide(){
    if(done)return;done=true;
    var el=document.getElementById('vtPreloader');
    if(!el)return;
    el.classList.add('vt-hide');
    setTimeout(function(){el.remove();},500);
  }
  window.hidePreloader=hide;
  var start=Date.now();
  // Hide once the page content is ready (shown at least 0.4 s so it doesn't flash)
  function ready(){setTimeout(hide,Math.max(0,400-(Date.now()-start)));}
  if(document.readyState!=='loading')ready();
  else document.addEventListener('DOMContentLoaded',ready);
  window.addEventListener('load',hide);
  setTimeout(hide,2500);                                   // never block the page for long
  window.addEventListener('pageshow',function(e){if(e.persisted)hide();}); // back/forward cache
})();
</script>
`;

/* Clean URLs for in-page links: a click on <a href="#register"> scrolls smoothly
   to the section WITHOUT adding "#register" to the address bar, and a page opened
   with a section in its address (e.g. /#solutions) still scrolls there, then the
   "#..." part is removed. Links handled by other scripts (dropdowns, tabs, modals),
   new-tab clicks and links marked data-keep-hash are left alone. */
const CLEAN_HASH_SNIPPET = `
<!-- Clean in-page links (added by the server: blog/preloader.js) -->
<script data-vt-cleanhash>
(function(){
  if(window.__vtCleanHash)return;window.__vtCleanHash=true;
  function target(id){
    if(!id)return null;
    try{id=decodeURIComponent(id);}catch(e){}
    return document.getElementById(id)||document.getElementsByName(id)[0]||null;
  }
  function cleanUrl(){
    if(history.replaceState)history.replaceState(history.state,'',location.pathname+location.search);
  }
  // Runs on window (after page scripts), so clicks they already handled are skipped
  window.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;
    if(!a||a.hasAttribute('data-keep-hash')||a.hasAttribute('data-bs-toggle')||a.hasAttribute('download'))return;
    if(a.target&&a.target!=='_self')return;
    var href=a.getAttribute('href');
    if(!href||href.indexOf('#')===-1)return;
    var url;try{url=new URL(a.href,location.href);}catch(err){return;}
    if(url.origin!==location.origin||url.pathname!==location.pathname||url.search!==location.search)return;
    var id=url.hash.slice(1);
    if(!id){e.preventDefault();return;}                       // href="#" placeholder: no "#", no jump
    if(id==='top'){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});return;}
    var el=target(id);
    if(!el)return;
    e.preventDefault();
    el.scrollIntoView({behavior:'smooth',block:'start'});
    if(location.hash)cleanUrl();
  });
  // Opened with "#section" in the address: let the browser scroll there, then tidy the address
  function tidy(){ if(location.hash&&target(location.hash.slice(1)))cleanUrl(); }
  if(document.readyState==='complete')setTimeout(tidy,300);
  else window.addEventListener('load',function(){setTimeout(tidy,300);});
})();
</script>
`;

const BODY_TAG = /<body(\s[^>]*)?>/i;

// Adds the preloader right after <body>, unless the page opts out or has its own
function injectPreloader(html) {
  const m = BODY_TAG.exec(html);
  if (!m) return html;
  let add = "";
  if (process.env.PRELOADER !== "false" && !html.includes('id="vtPreloader"') && !/data-no-preloader/i.test(m[0])) {
    add += SNIPPET;
  }
  if (!html.includes("data-vt-cleanhash")) add += CLEAN_HASH_SNIPPET;
  if (!add) return html;
  const at = m.index + m[0].length;
  return html.slice(0, at) + add + html.slice(at);
}

/* ---------- middleware for the static .html pages in public/ ---------- */

function preloaderMiddleware(publicDir) {
  const root = path.resolve(publicDir);
  const cache = new Map(); // file -> { mtimeMs, html }

  function resolveHtml(urlPath) {
    let p;
    try { p = decodeURIComponent(urlPath); } catch { return null; }
    if (p.includes("\0")) return null;
    const candidates = p.endsWith("/")
      ? [p + "index.html"]
      : /\.html?$/i.test(p) ? [p] : [p + ".html", p + "/index.html"];
    for (const c of candidates) {
      const file = path.resolve(root, "." + c);
      if (file !== root && !file.startsWith(root + path.sep)) continue; // stay inside public/
      try { if (fs.statSync(file).isFile()) return file; } catch { /* try next */ }
    }
    return null;
  }

  return function (req, res, next) {
    if (req.method !== "GET" && req.method !== "HEAD") return next();
    if (req.path.startsWith("/api/") || req.path.startsWith("/blog-admin")) return next();
    // Same rule as express.static: a folder URL without "/" is redirected, so leave those to it
    const file = resolveHtml(req.path);
    if (!file) return next();
    if (!req.path.endsWith("/") && !/\.html?$/i.test(req.path) && file.endsWith(path.sep + "index.html") &&
        !fs.existsSync(path.resolve(root, "." + req.path + ".html"))) {
      return next();
    }

    let stat;
    try { stat = fs.statSync(file); } catch { return next(); }
    let entry = cache.get(file);
    if (!entry || entry.mtimeMs !== stat.mtimeMs) {
      try {
        entry = { mtimeMs: stat.mtimeMs, html: injectPreloader(fs.readFileSync(file, "utf8")) };
      } catch { return next(); }
      cache.set(file, entry);
      if (cache.size > 500) cache.delete(cache.keys().next().value);
    }
    res.set("Last-Modified", stat.mtime.toUTCString());
    res.type("html").send(entry.html);
  };
}

module.exports = { injectPreloader, preloaderMiddleware };
