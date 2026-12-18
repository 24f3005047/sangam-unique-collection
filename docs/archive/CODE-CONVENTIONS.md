# Code conventions

> **Background note from an earlier version.** Parts of this describe a cart, prices,
> reviews or business details the site no longer has. For the site as it is now, see
> the [README](../../README.md), [PAGES.md](../PAGES.md) and [BEFORE-GOING-LIVE.md](../BEFORE-GOING-LIVE.md).

Patterns used throughout. Follow them and new code will look like it belongs.

---

## File structure

Every page, in this order:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  meta, title, fonts
  <style>
    1. :root tokens          (identical across pages)
    2. resets
    3. .shell
    4. header / nav
    5. buttons and shared bits
    6. page-specific sections, top to bottom
    7. overlays — drawers, modals, toast
    8. @media blocks, always last, widest to narrowest
  </style>
</head>
<body>
  <div class="shell">
    <header>…</header>
    …sections…
    <footer>…</footer>
  </div>
  <!-- overlays live OUTSIDE .shell so they aren't clipped by overflow:hidden -->
  <div class="scrim">…</div>
  <aside class="drawer">…</aside>
  <div class="toast"></div>
  <script>
    /*__CATALOG__*/
    constants → state → render functions → event handlers → init call
  </script>
</body>
</html>
```

That last point matters: **`.shell` has `overflow:hidden`** for its rounded
corners. Anything `position:fixed` inside it gets clipped. Drawers, modals, the
lightbox and the toast all sit outside it.

---

## CSS

**Section comments** in a consistent banner so a 900-line stylesheet stays
navigable:

```css
/* ---------- Rate card ---------- */
```

**Custom properties for everything with meaning.** No raw hex in a rule unless
it's genuinely one-off. If a colour appears twice, it's a token.

**Class naming** — short, lowercase, no methodology. `.card`, `.thumb`, `.price`,
`.card-body`. State is `.on`, not `.active` or `.is-active`. Hidden is the
`hidden` attribute plus `[hidden]{display:none!important}`, not a class.

```css
.chip{ … }
.chip.on{ background:var(--ink); color:#fff; }
```

**Multi-property lines are fine** when the properties belong together:

```css
.btn{display:inline-flex;align-items:center;gap:10px;background:var(--ink);color:#fff;
  padding:15px 26px;border-radius:999px;font-size:13.5px;font-weight:700;transition:.25s}
```

Wrap at a natural break, indent the continuation two spaces. This is deliberate —
it keeps a whole component visible without scrolling.

**Media queries at the bottom**, widest first:

```css
@media (max-width:1080px){ … }
@media (max-width:860px){ … }
@media (max-width:520px){ … }
```

**Beware class collisions.** A `.done` class for a confirmation pane silently
matched the checkout stepper's completed steps and broke the layout. Prefer an id
selector for one-off page regions, and check before reusing a generic word.

---

## JavaScript

**Section banners** matching the CSS style:

```js
/* ============================================================
   CART
   ============================================================ */
```

**State is a handful of module-level variables.** No store, no framework.

```js
let mode = 'retail', cat = 'all', sort = 'pop', page = 1;
const cart = [];
```

**Render functions rebuild `innerHTML` from state.** Name them `render()` for the
main one, `drawX()` for parts.

```js
function render(){
  drawRail();
  drawSidebar();
  drawPills();
  document.getElementById('grid').innerHTML = list.map(cardHTML).join('');
  drawPager(list.length);
}
```

**Event handlers mutate state then call render.** Nothing else.

```js
document.getElementById('sort').onchange = e => {
  sort = e.target.value; page = 1; render();
};
```

**Delegate events on containers**, not on regenerated children — otherwise
handlers are lost on every re-render:

```js
chipsEl.onclick = e => {
  const b = e.target.closest('.chip'); if(!b) return;
  cat = b.dataset.c; render();
};
```

**Template literals for markup.** Keep the indentation readable:

```js
const cardHTML = p => `<article class="card">
    <div class="thumb">
      ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
      <img src="${U(p.img,600)}" alt="${p.n}">
    </div>
  </article>`;
```

**Arrow functions for small helpers, `function` for anything called from
markup** (`onclick="foo()"` needs a hoisted global).

**Naming:** `SCREAMING_CASE` for constants and data (`SLABS`, `PRODUCTS`,
`COUPONS`), `camelCase` for everything else, short names for tight scopes
(`p` for product, `l` for line, `t` for totals) and descriptive ones for anything
that escapes a few lines.

---

## Money

**Always integers of rupees.** No floats, no paise. `Math.round()` at the point a
rate is derived, then multiply:

```js
const rate = Math.round(p.wholesale * (1 - slab.off));  // round the rate
const line = rate * qty;                                 // exact multiplication
```

Rounding per-piece and then multiplying is how a rate card actually works, and it
means the line total always equals rate × quantity with no drift.

**Format with `inr()`** — never manual string building. It uses `en-IN` grouping,
which is 1,24,900 and not 124,900.

```js
const inr = n => '₹' + n.toLocaleString('en-IN');
```

---

## Images

Every `<img>` needs an `onerror` fallback so a failed load never shows a broken
icon:

```html
<img src="${U(p.img,600)}" alt="${p.n}"
     onerror="this.classList.add('ph');this.alt=''">
```

```css
img.ph{ background:linear-gradient(135deg,#efe4ff,#ffe1ec 55%,#ffe9d9); min-height:100px }
/* small avatars need the min-height removed or they stretch */
.avatar.ph, .line img.ph{ min-height:0 }
```

That `min-height` override caught us twice — a 38px avatar with a 100px minimum
becomes a tall oval. If you add a new small image, add it to that rule.

---

## Forms

Every form is currently a demo. Keep the shape consistent so wiring them later is
mechanical:

```js
function sendEnq(e){
  e.preventDefault();
  // validate, show inline errors
  // show success state
  return false;
}
```

Validation marks the field's wrapper, doesn't just alert:

```js
function mark(id, ok, msg){
  const f = document.getElementById(id);
  f.classList.toggle('bad', !ok);
  if(msg) f.querySelector('.err').textContent = msg;
  return ok;
}
```

**Error messages say what to do**, and where possible say what's wrong with the
specific input:

> ✅ "SANGAM10 needs a subtotal of ₹999 — you're ₹500 short."
> ❌ "Invalid coupon."

---

## Accessibility as you write

Not retrofitted — done at the time:

```html
<button aria-label="Remove from bag">×</button>
<svg aria-hidden="true" focusable="false">…</svg>
<label for="i-phone">Phone</label>
<input id="i-phone" autocomplete="tel" aria-describedby="i-phone-err">
```

Anything interactive must be reachable by keyboard and visible when focused. See
[ACCESSIBILITY.md](ACCESSIBILITY.md) for what still needs retrofitting.

---

## Comments

Explain **why**, never what. The code says what it does.

```js
// Each block already carries its own ease over the body — a size M tee is cut
// 40" for a ~38" chest. So we add the BLOCK's ease to find the natural size,
// then shift by whole sizes for how the customer likes it to sit.
const BLOCK_EASE = {regular:2, relaxed:4, oversized:7};
```

That comment exists because the obvious implementation is wrong, and someone
"simplifying" it would reintroduce a two-size error.

---

## Before you commit

1. `node sitecheck.js` — no errors, no broken links
2. Look at the page at 1440px and 390px
3. Tab through anything you touched
4. If you changed the catalogue, `./build.sh` first
5. If you changed a price rule, verify one total by hand

---

## Things not to do

- **Don't add a framework** to solve a problem this site doesn't have
- **Don't use browser storage** in these files while they're previewed in chat —
  it fails silently. State goes in the URL. See [ARCHITECTURE.md](ARCHITECTURE.md)
- **Don't edit the injected catalogue block** inside an HTML file — `build.sh`
  overwrites it
- **Don't use floats for money**
- **Don't remove the `onerror` fallbacks** — external images fail regularly
- **Don't add a dependency** without a genuine reason. Zero is the current count
  and it's an asset
