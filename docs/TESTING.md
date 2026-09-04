# Testing

There is no test framework here, and for a project this size that's the right
call. What exists instead is a set of Playwright scripts that drive a real
browser against the real pages and assert on real output.

**The principle throughout: never trust arithmetic you haven't checked by hand.**

---

## Setup

```bash
npm install playwright
```

Chromium is already present in this environment at
`/opt/pw-browsers/chromium-1194/chrome-linux/chrome`, so the scripts pass an
explicit `executablePath`. On your own machine, drop that option and run
`npx playwright install chromium` once.

---

## The scripts

| Script | Covers |
|---|---|
| `vcheck.js` | All six pages — load, console errors, links, contact buttons, no ₹ anywhere, no cart wording, mobile overflow |
| `sitecheck.js` | All pages — load, links, console errors, mobile overflow |
| `pcheck.js` | Product page |
| `scheck.js` | Shop page — filters, sort, pagination |
| `wcheck.js` | Wholesale page |
| `sgcheck.js` | Size guide — tables, fit finder |
| `audit.js` | SEO and accessibility audit across all pages |

`vcheck.js` is the one that matters after the v0.9 scope change: it asserts that
no page renders a `₹` and that no page still says "add to cart", "your bag",
"subtotal" or "checkout" — the cheapest possible guard against a price or a cart
control creeping back in.

Run any of them:

```bash
node sitecheck.js
```

They print JSON. Read it, or pipe it through `python3 -m json.tool`.

> These live in the project root and should be moved into `tests/` and committed
> properly. Noted in [ROADMAP.md](ROADMAP.md).

---

## The one that matters most

`sitecheck.js` is the regression test. Run it after **every** change:

```bash
node sitecheck.js 2>/dev/null | python3 -c "
import sys,json; d=json.load(sys.stdin)
print('errors:', d['errs']); print('broken links:', d['brokenLinks'])"
```

It should always print two empty lists. If either has content, something broke.

It checks: every page loads, every internal link resolves to a file that exists,
no JavaScript errors on any page, and no horizontal overflow at 390px.

---

## How the scripts are written

The pattern is consistent — drive the page like a user, read back what changed:

```js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: CHROME });
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });

  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => {
    // ignore blocked external images — this sandbox has no network
    if (m.type() === 'error' && !/ERR_|Failed to load resource/.test(m.text()))
      errs.push(m.text());
  });

  await p.goto('file:///root/sangam/cart.html', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(1200);

  await p.fill('#couponIn', 'SANGAM10');
  await p.click('.coupon button');
  await p.waitForTimeout(300);

  const total = await p.$eval('#sumBox .srow.total', e => e.textContent);
  console.log(JSON.stringify({ total, errs }, null, 1));

  await b.close();
})();
```

Two habits worth keeping:

- **Filter network errors out of the console check.** This environment blocks
  external images, so every page logs `ERR_TUNNEL_CONNECTION_FAILED`. Those
  aren't bugs. Real JS errors come through `pageerror`.
- **Screenshot and actually look.** Several bugs in this project were invisible to
  assertions and obvious in a picture.

---

## Verify the maths by hand

This caught real bugs. Before trusting a total, compute it independently:

> These worked examples are **historical** — the site no longer displays or
> calculates any price. They are kept because the arithmetic is the reference for
> what to quote a buyer, and because the habit is the point: never trust a total
> you have not computed independently.

**Retail bag** — jacket ₹1,249×1, baggy tee ₹699×2, jogger ₹799×1

```
1249 + 1398 + 799            = 3446   subtotal
SANGAM10 = round(3446 × 0.10) =  345
3446 − 345                    = 3101   ≥ 999 so shipping free
```

**Wholesale, 60 pieces, 8% slab**

```
1290 × 0.92 = 1186.8 → 1187
 340 × 0.92 =  312.8 →  313
 410 × 0.92 =  377.2 →  377
(1187 + 313 + 377) × 20        = 37,540
GST: 1187×20×0.12 = 2848.8      (base 1290 > 1000 → 12%)
      313×20×0.05 =  313
      377×20×0.05 =  377        = 3,539
                          total = 41,079
```

Both matched the page exactly. That's the standard.

---

## Bugs this approach caught

Worth reading — each was invisible until something specific was checked.

**1. Fit finder off by two sizes.** A 40″ chest recommended XL on a t-shirt. The
size blocks already include ease, and the finder was adding more on top. Only
found by sanity-checking the output against real-world sizing rather than testing
that the function returned *something*.

**2. `.done` class collision.** The confirmation pane's `.done` class also matched
the checkout stepper's completed steps, injecting 116px of padding and stretching
the header. Found by measuring element heights when a screenshot looked wrong.

**3. Sold-out hero product.** A rule marking every 9th product sold out happened
to catch the Varsity Bomber Jacket — the hero product on the home page. Found
because a test clicking "Add to Cart" timed out on a disabled button.

**4. Select values carrying display text.** Size dropdowns had option values of
`"L — sold out"` instead of `"L"`. Found when `selectOption('L')` failed.

**5. Duplicated fabric line in list view.** The description repeated the fabric
text already shown above it. Found by looking at a screenshot.

**6. A leftover `drawCart()` call.** After the cart was removed in v0.9, one call
survived at the end of the shop page's `render()`, throwing on every filter
change. Found by `vcheck.js` — a console-error check on all six pages, which is
exactly the kind of thing that is invisible until something watches for it.

**7. A discount badge and a discount sort that outlived the prices.** "-45% Off"
on the home page's Best Selling card, and a "Biggest discount" option in the shop
sort. Both found by looking at screenshots after the price removal was
"finished".

Four of those seven were found by looking at pictures, not by assertions. Take
screenshots.

---

## Manual checklist

Automation can't cover these. Before any release:

**Cross-browser** — Chrome, Safari (iOS especially), Firefox. Safari is where
`backdrop-filter`, `aspect-ratio` and date handling differ.

**Real device** — a real Android phone on mobile data. Emulated viewports don't
show you slow image loading or how the sticky headers feel with a thumb.

**Keyboard only** — unplug the mouse, tab through every page. Currently this
fails: there are no focus styles. See [ACCESSIBILITY.md](ACCESSIBILITY.md).

**Screen reader** — VoiceOver (⌘F5 on Mac) or NVDA on Windows.

**The unhappy paths:**
- Empty cart, then checkout
- Coupon that doesn't qualify, then edit the cart until it stops qualifying
- Every form field left blank
- Quantity above stock, and below MOQ
- A product slug that doesn't exist
- Switching retail ⇄ wholesale with items in the bag
- Slow network — throttle to Slow 3G in DevTools

---

## If you add a proper test setup later

Only worth it once there's a backend or a build step. Then:

- **Playwright Test** — same API, plus parallelism, retries and HTML reports
- **Vitest** — for pure functions (pricing, slabs, GST) once they're extracted
  into modules
- **axe-core** in CI — fails the build on accessibility regressions
- **Lighthouse CI** — fails the build if performance drops

For now, `sitecheck.js` after every change plus a screenshot is enough, and it's
more than most projects this size actually do.
