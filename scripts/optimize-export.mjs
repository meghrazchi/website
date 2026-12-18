// Post-build step for the static export (runs after `next build`). It only
// rewrites the exported HTML; React and Next.js themselves are unchanged.
//
// 1. Inline the stylesheet. The page cannot paint until the external CSS file
//    has downloaded (a render-blocking request chain: HTML → CSS). Putting it in
//    a <style> tag lets the first paint happen with the HTML alone. Next's own
//    `experimental.inlineCss` also copies the CSS into the RSC payload twice,
//    tripling it; doing it here keeps one copy. After hydration React may still
//    add the original <link> for its stylesheet bookkeeping; that request is
//    off the critical path and cached for a year.
//
// 2. Defer hydration scripts until after the first paint. The pages are fully
//    rendered HTML, so the JS is only needed to make the tabs, filters, menu and
//    theme toggle interactive. Loading ~165 KB of script up front competes with
//    the HTML and fonts on slow mobile connections. Next.js already loads every
//    chunk with `async` (no ordering guarantees), so inserting the same tags
//    after the first paint keeps React's behaviour unchanged. Inline RSC payload
//    scripts and the `noModule` polyfill stay where they are.
//
// 3. Hold back below-the-fold (`loading="lazy"`) images until the same moment.
//    Their width/height attributes keep the layout stable meanwhile; once
//    restored they lazy-load as usual. Eager/priority images are untouched.

import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT_DIR = path.resolve(process.argv[2] ?? "out");

const STYLESHEET_LINK =
  /<link rel="stylesheet" href="(\/_next\/static\/[^"]+\.css)" data-precedence="([^"]*)"\/>/g;
const SCRIPT_TAG =
  /<script src="(\/_next\/static\/chunks\/[^"]+\.js)"((?: id="[^"]*")?) async=""><\/script>/g;
const SCRIPT_PRELOAD =
  /<link rel="preload" as="script"[^>]*href="\/_next\/static\/chunks\/[^"]+\.js"[^>]*\/>/g;

const LAZY_IMG = /<img\b[^>]*\bloading="lazy"[^>]*>/g;

// 1. Restore deferred below-the-fold images right after first contentful paint
//    (srcset first, so the browser picks the right candidate once).
// 2. Load the Next.js hydration scripts on first user interaction (pointer,
//    keyboard, touch, or scroll) or once the page is idle after `load`, so
//    hydration never competes with LCP paint or creates a long main-thread task
//    during initial load. Images are always restored before scripts attach.
const loader = (scripts) =>
  `<script>(function(){var s=${JSON.stringify(scripts)},ir=0,d=0;function r(){if(ir)return;ir=1;var m=document.querySelectorAll("img[data-defer-src]");for(var j=0;j<m.length;j++){var im=m[j],ss=im.getAttribute("data-defer-srcset");if(ss!==null){im.setAttribute("srcset",ss);im.removeAttribute("data-defer-srcset")}im.setAttribute("src",im.getAttribute("data-defer-src"));im.removeAttribute("data-defer-src")}}function g(){if(d)return;d=1;r();for(var i=0;i<s.length;i++){var e=document.createElement("script");e.src=s[i][0];e.async=true;if(s[i][1])e.id=s[i][1];document.body.appendChild(e)}}function a(){setTimeout(r,0)}try{if(PerformanceObserver.supportedEntryTypes.indexOf("paint")<0)throw 0;new PerformanceObserver(function(l){if(l.getEntriesByName("first-contentful-paint").length)a()}).observe({type:"paint",buffered:true})}catch(x){requestAnimationFrame(function(){requestAnimationFrame(a)})}var ev=["pointerdown","keydown","touchstart","scroll"];for(var k=0;k<ev.length;k++)addEventListener(ev[k],g,{once:true,passive:true});addEventListener("load",function(){if("requestIdleCallback"in window)requestIdleCallback(g,{timeout:2500});else setTimeout(g,2000)},{once:true});setTimeout(g,4000)})()</script>`;

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(full);
    else if (entry.name.endsWith(".html")) yield full;
  }
}

const cssCache = new Map();
async function readCss(href) {
  if (!cssCache.has(href)) {
    const css = await readFile(path.join(OUT_DIR, href), "utf8");
    if (/<\/style/i.test(css)) throw new Error(`optimize-export: "</style" in ${href}`);
    // Relative url()s (e.g. fonts at ../media/x.woff2) are relative to the CSS
    // file; once inlined they would resolve against the page, so make them
    // absolute.
    const base = new URL(href, "https://x");
    const rebased = css.replace(
      /url\((["']?)(?![a-z][a-z0-9+.-]*:|\/|#)([^)"']+)\1\)/gi,
      (_, quote, url) => `url(${quote}${new URL(url, base).pathname}${quote})`,
    );
    cssCache.set(href, rebased);
  }
  return cssCache.get(href);
}

let inlined = 0;
let deferred = 0;
for await (const file of htmlFiles(OUT_DIR)) {
  const html = await readFile(file, "utf8");
  let next = html;

  const links = [...next.matchAll(STYLESHEET_LINK)];
  for (const [tag, href, precedence] of links) {
    const css = await readCss(href);
    next = next.replace(
      tag,
      () => `<style data-precedence="${precedence}" data-href="${href}">${css}</style>`,
    );
  }
  if (links.length > 0) inlined += 1;

  const scripts = [];
  next = next.replace(SCRIPT_TAG, (_, src, idAttr) => {
    scripts.push(idAttr ? [src, idAttr.match(/id="([^"]*)"/)[1]] : [src]);
    return "";
  });
  if (scripts.length > 0) {
    // Below-the-fold images: Chrome starts lazy images that are within ~1250px
    // of the viewport right away, so they compete with the first paint on
    // mobile. Hold their URLs back until the loader runs after the first paint.
    next = next.replace(LAZY_IMG, (tag) =>
      /\ssrc="/.test(tag)
        ? tag.replace(/(\s)srcset="/i, "$1data-defer-srcset=\"").replace(/(\s)src="/, "$1data-defer-src=\"")
        : tag,
    );
    next = next.replace(SCRIPT_PRELOAD, "");
    if (!next.includes("</body>")) throw new Error(`optimize-export: no </body> in ${file}`);
    next = next.replace("</body>", () => `${loader(scripts)}</body>`);
    deferred += 1;
  }

  if (next !== html) await writeFile(file, next);
}

// Fail loudly if a Next.js upgrade changes the markup this relies on.
if (inlined === 0) throw new Error("optimize-export: no stylesheet links found to inline");
if (deferred === 0) throw new Error("optimize-export: no Next.js script tags found to defer");
console.log(`optimize-export: inlined CSS in ${inlined} pages, deferred hydration in ${deferred} pages`);
