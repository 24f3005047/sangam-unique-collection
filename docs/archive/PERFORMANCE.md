# Performance

> **Background note from an earlier version.** Parts of this describe a cart, prices,
> reviews or business details the site no longer has. For the site as it is now, see
> the [README](../../README.md), [PAGES.md](../PAGES.md) and [BEFORE-GOING-LIVE.md](../BEFORE-GOING-LIVE.md).

Your buyers are shop owners on phones, often on patchy 4G in a market. Speed is
not a vanity metric here — it decides whether the page is seen at all.

---

## Where it stands

| Page | Total | CSS | JS | HTML |
|---|---|---|---|---|
| index | 45 KB | 18 | 14 | 13 |
| shop | 50 KB | 17 | 25 | 6 |
| product | 62 KB | 20 | 29 | 12 |
| wholesale | 58 KB | 19 | 22 | 16 |
| about | 53 KB | 18 | 23 | 11 |
| cart | 50 KB | 16 | 29 | 5 |
| checkout | 54 KB | 13 | 33 | 8 |
| size-guide | 55 KB | 18 | 25 | 11 |

**Good:** no framework, no dependencies, no bundler. A page is one request for
~50 KB of HTML, and it renders immediately. Most e-commerce sites ship 500 KB of
JavaScript before showing a product.

**Bad:** the bulk of that CSS is the same bytes repeated six times, and it
cannot be cached between pages because it's inline. Every navigation re-downloads
it.

---

## The single biggest win: extract the CSS

```
Now:      8 pages × ~18 KB inline CSS = re-downloaded on every navigation
After:    1 × assets/site.css, cached after the first page
```

A visitor browsing five pages currently downloads ~90 KB of identical CSS. After
extraction: ~18 KB once. That's the foundation refactor in
[ROADMAP.md](ROADMAP.md), and performance is a second reason to do it beyond
maintainability.

Keep genuinely page-specific rules inline — the size guide's diagram styles, the
checkout stepper — so the shared file stays lean.

---

## Images — the real weight

The HTML is small; the photos are not. Currently every image is hotlinked from
Unsplash at `w=700` or `w=600`, which is roughly 60–120 KB each. The shop page
loads 12 at once.

### When you switch to your own photos

**Format.** Serve WebP with a JPEG fallback. WebP is 25–35% smaller at the same
quality and is supported by every browser your buyers use.

```html
<picture>
  <source srcset="assets/products/jacket-01.webp" type="image/webp">
  <img src="assets/products/jacket-01.jpg" alt="Varsity Bomber Jacket"
       width="600" height="600" loading="lazy" decoding="async">
</picture>
```

**Sizes to export** — three per product covers every use:

| Use | Width | Target |
|---|---|---|
| Cart line, thumbnail | 200px | under 15 KB |
| Grid card | 600px | under 60 KB |
| Product gallery, lightbox | 1200px | under 150 KB |

Then `srcset` lets the browser pick:

```html
<img srcset="jacket-200.webp 200w, jacket-600.webp 600w, jacket-1200.webp 1200w"
     sizes="(max-width: 560px) 50vw, 250px"
     src="jacket-600.webp" alt="…" width="600" height="600" loading="lazy">
```

A phone on the shop grid then downloads the 200px version, not the 1200px one.

**Compression.** `squoosh.app` for a handful, or in bulk:

```bash
# resize + convert a folder
for f in raw/*.jpg; do
  n=$(basename "$f" .jpg)
  cwebp -q 80 -resize 600 0 "$f" -o "assets/products/${n}-600.webp"
  cwebp -q 80 -resize 200 0 "$f" -o "assets/products/${n}-200.webp"
  cwebp -q 82 -resize 1200 0 "$f" -o "assets/products/${n}-1200.webp"
done
```

Quality 80 is visually lossless for clothing on a plain background.

---

## Layout shift

No image declares `width` and `height`, so the browser reserves no space and the
page jumps as photos arrive. This is measured by Google as **Cumulative Layout
Shift** and it affects ranking.

Add the intrinsic dimensions to every `<img>`. CSS continues to control the
displayed size — the attributes only give the browser an aspect ratio to reserve.

Also: **the first visible image should not be `loading="lazy"`.** On the product
page the main gallery image and on the home page the hero image are the Largest
Contentful Paint element; lazy-loading them delays the metric they define.

```html
<!-- hero / main product image -->
<img src="…" width="800" height="1000" fetchpriority="high" decoding="async">
```

---

## Fonts

Two Google Fonts families load render-blocking from an external origin.

Improvements, in order of payoff:

1. **`display=swap`** is already in the URL — good, text renders immediately in
   the fallback.
2. **Self-host.** Download the woff2 files into `assets/fonts/`. Removes a DNS
   lookup, a TLS handshake and a request to a third party, and removes a
   dependency on Google. Roughly 40–60 KB for the weights actually used.
3. **Subset.** Latin only, and only the weights in use (400, 600, 700, 800).
   Sacramento is used for one word — subset it to just the characters in
   "Sangam".
4. **Preload the critical font:**
   ```html
   <link rel="preload" href="/assets/fonts/jakarta-700.woff2"
         as="font" type="font/woff2" crossorigin>
   ```

Match the fallback stack's metrics so the swap doesn't shift layout —
`size-adjust` in an `@font-face` for the fallback handles this.

---

## Caching

Once on real hosting, set long cache lifetimes on static assets and short ones on
HTML.

```
# _headers  (Netlify / Cloudflare Pages)
/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: public, max-age=0, must-revalidate
```

Fingerprint asset filenames (`site.a3f9c2.css`) so a year-long cache is safe and
a change still ships instantly.

---

## Targets

Measure with Lighthouse on **Mobile / Slow 4G**, not desktop.

| Metric | Target | Why |
|---|---|---|
| Largest Contentful Paint | < 2.5s | Core Web Vital |
| Cumulative Layout Shift | < 0.1 | Core Web Vital — currently failing |
| Interaction to Next Paint | < 200ms | Core Web Vital |
| Total page weight | < 500 KB | Reasonable on 4G |
| Lighthouse Performance | > 90 | Achievable for a static site |

The site should score well already on the JS-related metrics — there is barely
any JavaScript and no main-thread blocking. The wins are all in images, CSS
duplication and fonts.

---

## Don't do these

Tempting and wrong for this project:

- **Adding a framework** to "optimise" — it would add 40–130 KB of runtime to
  solve a problem this site doesn't have
- **A service worker** before there's a reason — complexity, cache-invalidation
  bugs, no benefit at this size
- **Inlining images as base64** — they can't be cached separately and they inflate
  the HTML
- **Minifying by hand** — let the host do it, or add it to `build.sh` as a
  separate output so the source stays readable

---

## Checklist

- [ ] Extract CSS to a shared cached file
- [x] Add `width`/`height` to every image (done v0.10; the lightbox image is exempt — it is a modal and cannot shift layout)
- [ ] Replace Unsplash with self-hosted WebP at three sizes
- [ ] `srcset` + `sizes` on grid images
- [ ] `fetchpriority="high"` on hero and main product images, remove their lazy
- [ ] Self-host and subset the fonts
- [ ] Preload the primary font weight
- [ ] Cache headers on the host
- [ ] Lighthouse mobile run, record the numbers here
