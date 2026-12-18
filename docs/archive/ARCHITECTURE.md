# Architecture

> **Background note from an earlier version.** Parts of this describe a cart, prices,
> reviews or business details the site no longer has. For the site as it is now, see
> the [README](../../README.md), [PAGES.md](../PAGES.md) and [BEFORE-GOING-LIVE.md](../BEFORE-GOING-LIVE.md).

How this site is put together, and the reasoning behind each choice.

---

## The shape of it

Eight standalone HTML pages. Each one contains its own `<style>` block and its own
`<script>` block. There is no framework, no bundler, no package.json for the site
itself, and no server.

```
Browser  ──►  index.html      (self-contained: HTML + CSS + JS)
              shop.html       (self-contained)
              product.html    (self-contained)
              ...
```

**Why plain HTML.** The site is a brochure with a shopping flow attached. A
framework would add a build step, a dependency tree and a deployment pipeline to
solve problems this project doesn't have. A manufacturer's website should still
open in five years without anyone running `npm install` against packages that no
longer exist. Static files on a CDN are also free to host and impossible to take
down with a traffic spike.

**Why self-contained pages.** Each file works when double-clicked from a folder,
with no server. That made every stage reviewable immediately. The cost is
duplication, covered below.

---

## The shared catalogue

The one thing that genuinely must not diverge is the product data. It lives in a
single file and is *injected* into pages at build time.

```
_shared/catalog.js
        │
        │  ./build.sh
        ▼
shop.html  product.html  wholesale.html  about.html  size-guide.html
```

Each of those pages contains a marker inside its `<script>` block:

```js
/*__CATALOG__*/
```

`build.sh` replaces that marker with the full contents of `_shared/catalog.js`. On
subsequent runs it finds the previously-injected block (by its header comment and
its last line, `const ALL_COLORS`) and swaps it for the current version.

**Why injection rather than `<script src>`.** A separate JS file would be the
normal answer, and it is where this should end up. But `file://` pages loaded by
double-clicking hit CORS restrictions on some browsers, and every page needed to
stay reviewable as a single file. Injection keeps the source single and the output
self-contained.

### Editing products

```bash
vim _shared/catalog.js     # edit the RAW array
./build.sh                 # push into the five pages
```

**Forgetting `build.sh` is the most likely mistake anyone will make on this
project.** The source file changes, the site doesn't.

---

## Passing state between pages

There is no localStorage, no sessionStorage, no cookies. State moves through the
**URL query string**.

```
product.html?p=six-pocket-cargo
shop.html#hoodie
size-guide.html#cargo
```

The URL-encoded cart format that used to carry a bag between pages
(`cart.html?items=slug:qty:colour:size`) went away with the cart in v0.9. What
remains is the product slug and the category deep links.

**Why not browser storage.** Two reasons. Practically, the preview environment
this was built and reviewed in doesn't hold browser storage reliably, so a cart
that depended on it would appear broken. Architecturally, the URL approach has a
genuine benefit: a bag becomes a shareable link. A wholesale buyer can send their
selection to a colleague, or paste it into WhatsApp, and it opens exactly as they
left it.

**The cost:** the cart does not survive a refresh or a closed tab. Adding
`localStorage` on top of this is a small change — see
[FUTURE-FEATURES.md](../FUTURE-FEATURES.md#cart-persistence) — and the URL path should
be kept as the sharing mechanism even after storage is added.

---

## How a page is organised

Every page follows the same internal order, top to bottom:

```html
<head>
  <title>, fonts
  <style>
    :root { design tokens }
    reset / base
    .topbar, .btn, shared components
    page-specific components
    @media queries, largest breakpoint first
  </style>
</head>
<body>
  <div class="shell">     ← the floating white card
    <header class="topbar">
    …page content…
    <footer>
  </div>
  overlays: .drawer, .modal, .scrim, .toast
  <script>
    /*__CATALOG__*/       ← injected product data
    constants and rules
    state variables
    render functions      ← draw*() / render()
    event handlers
    initial call
  </script>
</body>
```

### The render pattern

There is no virtual DOM and no reactive binding. Every page uses the same loop:

```js
let state = { … };                    // plain variables

function render() {                   // rebuild the affected HTML
  el.innerHTML = data.map(templateFn).join('');
}

button.onclick = () => {              // mutate state, then re-render
  state.thing = newValue;
  render();
};
```

Handlers are attached with inline `onclick="fn(i)"` in generated markup rather
than `addEventListener` after insertion. This is not the modern preference, but
with `innerHTML` re-rendering it avoids re-binding listeners on every draw and
keeps the template readable in one place.

**Consequence to be aware of:** any function called from inline markup must be a
global. Don't wrap page scripts in an IIFE or module without converting these to
delegated listeners first.

---

## Shared business logic

Since v0.9 the site shows no prices, so the pricing, GST and coupon logic is gone
from every page. What is left is `SLABS` in `wholesale.html` — four quantity bands
with no percentages attached — and the MOQ per style, which comes from the shared
catalogue. That removed what used to be the highest-risk duplication in the
project: three copies of the same rate maths that could silently disagree.

The historical rules are preserved in [BUSINESS-RULES.md](BUSINESS-RULES.md) as
the reference for what to quote a buyer.

**The duplication that replaced it** is the contact block. `_shared/contact.html`
and `_shared/contact.css` are the source, but they are pasted into all six pages
rather than injected — `build.sh` does not handle them. The phone number therefore
lives in three forms on every page: the `tel:` href, the `wa.me` href, and the
`WA_NUMBER` constant. Changing it is a find-and-replace across six files. The fix
is to extract it into `assets/site.js` along with the `waSend()` helper, or to add
it to `build.sh` the same way the catalogue is handled.

---

## Fallbacks and resilience

**Images.** Every `<img>` has an `onerror` handler that applies a `.ph` class,
painting a soft gradient instead of showing a broken-image icon, and clears the
`alt` text so it doesn't render as stray words. The site degrades to a coloured
layout rather than looking broken.

**Fonts.** Google Fonts are loaded with a full system-font fallback stack. If the
request fails the layout holds; only the typeface changes.

**JavaScript.** The site requires JS — product grids, filters and totals are all
rendered client-side. There is no no-JS fallback. Acceptable for a modern
storefront, worth knowing.

---

## Known technical debt

Ordered by how much trouble each will cause.

> Resolved in v0.10: `index.html` now uses the shared catalogue via the
> `/*__CATALOG__*/` marker, so all six pages render the same 38 styles.

### 1. The phone number lives in eighteen places

Three forms × six pages, plus the footers. Described above. This is now the most
likely thing to be got wrong when the real business details go in — see the
find-and-replace recipe in [BEFORE-GOING-LIVE.md](../BEFORE-GOING-LIVE.md).

### 2. Duplicated CSS

The same stylesheet is inlined in all six pages. A brand colour change is six
edits today. Extracting to `assets/site.css` cuts total page weight by
roughly 85% after the first page load, since the browser caches one stylesheet
instead of re-downloading it inline on every navigation.

### 3. No shared header or footer

The `.topbar` and `<footer>` markup is copy-pasted into every page. Adding a nav
item means six edits — this has already caused one inconsistency, where the home
page nav had five items while every other page had four.

### 4. Test scripts committed to the project root

`check.js`, `scheck.js`, `wcheck.js`, `kcheck.js` and friends sit next to the site
files. They belong in `tests/`.

---

## The refactor, when you do it

Do these in order. Each one is independently shippable.

```
1. Unify index.html onto the shared catalogue      (~1 hour)  ← do first
2. Extract _shared/rules.js, inject like catalog   (~2 hours)
3. Extract assets/site.css, link from every page   (~3 hours)
4. Extract header/footer into a small include step (~3 hours)
5. Move test scripts into tests/                   (~15 min)
```

Steps 3 and 4 mean pages stop being standalone files — they'll need a local HTTP
server to view. That's the right trade once the site is hosted, and the wrong one
while it's still being reviewed by double-clicking.
