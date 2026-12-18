# Data model

Everything the site knows about products lives in **`_shared/catalog.js`**.
Edit that file, run `./build.sh`, and all pages update.

---

## The one rule

> Never edit product data inside an HTML file. `build.sh` overwrites it.

`index.html` uses the shared catalogue like every other page.

## Real photos

Add them to `PHOTOS` in `_shared/catalog.js`, by product slug and colour key:

```js
'oversized-baggy-tee': {'ol':'photos/baggy-olive.jpg', 'bk':'photos/baggy-black.jpg'},
```

Then run `./build.sh`. Picking a colour shows its photo, and its enquiry link
previews it. Until a style is listed it uses placeholder photos, which do not
change with the colour.

---

## A product row

Products are defined as compact arrays in `RAW`, then expanded into full objects.
One row:

```js
// [ name, cat, fabric, moq, poolIndex, tag, colourKeys ]
['Varsity Bomber Jacket', 'jacket', 'Fleece body, PU sleeves',
  20, 0, '', 'bk,iv,tn,ol,pl'],
```

| Field | Type | Meaning |
|---|---|---|
| `name` | string | Display name. **The slug is derived from this** — renaming breaks existing links |
| `cat` | string | Category id, must exist in `CATS` |
| `fabric` | string | The one-line spec shown under the name |
| `moq` | number | Minimum order quantity for wholesale |
| `poolIndex` | number | Which photo from the category's pool is the primary image |
| `tag` | string | `'New'`, `'Bestseller'`, `'Hot'` or `''`. Drives the badge and the Collection filter. Use one only when it is true |
| `colourKeys` | string | Comma-separated keys from `PALETTE` |

**Add new styles at the end of `RAW`.** The style code (`SUC-HOO-1105`) comes from
the position in the list, so a row added in the middle changes the codes of all
rows after it.

**There are no price columns, on purpose.** Rates depend on the size of the lot
and are quoted per enquiry, so nothing on the site can go stale. `moq` stays
because a minimum order quantity is a fact about the style, not a price. If you
ever need to show prices again, the old formulas are kept in
[BUSINESS-RULES.md](BUSINESS-RULES.md).

---

## What gets computed

`PRODUCTS` is built from `RAW` at load. Each product gains:

```js
{
  i,        // index in RAW
  slug,     // 'varsity-bomber-jacket' — slugify(name)
  img,      // primary photo id
  gallery,  // up to 4 photo ids: primary first, then the rest of the pool
  colors,   // [{key, name, hex}] resolved from PALETTE
  sizes     // [{s, stock}] — see below
}
```

### Slugs

```js
slugify('Six Pocket Cargo')  →  'six-pocket-cargo'
```

The slug is the product's public identity — it appears in every URL as
`product.html?p=six-pocket-cargo`. **Renaming a product changes its slug and
breaks every link to it**, including any a customer has bookmarked or a supplier
has saved. If you must rename, keep the old slug working by adding an alias.

### Sizes and stock

Bottoms (`lower`, `cargo`, `short`) get waist sizes `28 30 32 34 36`.
Everything else gets `S M L XL XXL`.

Everything counts as available unless it is listed in `SOLD_OUT`:

```js
const SOLD_OUT = {
  'denim-shorts': 'all',
  'zipper-hoodie': ['M','L'],
};
```

Customers can still ask for a sold-out size. The "In stock only" filter appears
only when something is listed.

---

## Categories

```js
{id:'tshirt', name:'T-Shirts', words:'tee polo round neck ganji'}
```

Nine of them: `tshirt`, `baggy`, `shirt`, `hoodie`, `sweatshirt`, `jacket`,
`lower`, `cargo`, `short`. The `id` is used in URLs (`shop.html#hoodie`), the
`name` is displayed, and `words` are other names the search should understand.

Adding a category means: add to `CATS`, add a photo pool in `POOL`, a size chart
in `_shared/sizes.js`, a drawing in `_shared/garments.js`, its Hindi name in
`assets/hi.js`, then add products.

---

## Colours

```js
const PALETTE = {
  bk:['Black','#0e0e10'],  wh:['White','#ffffff'],   iv:['Ivory','#f4efe7'],
  gy:['Grey Melange','#b9b7b2'], nv:['Navy','#1e2a4a'], ol:['Olive','#5b6f52'],
  tn:['Tan','#8b5e3c'],    mr:['Maroon','#6d2434'],  pl:['Plum','#7b3f6d'],
  bg:['Beige','#d9c7ae'],  sk:['Sky','#a8c7e0'],     rd:['Rust','#b4552d'],
  mt:['Mint','#a9c9b4'],   ch:['Charcoal','#3a3a3e'], sn:['Sand','#e2d3bd']
};
```

Two-letter keys keep the product rows readable. The colour filter on the shop
page is built from whichever keys are actually used by at least one product.

---

## Photos

Grouped by category in `POOL`:

```js
POOL = {
  jacket: ['1591047139829-d91aecb6caea', '1624548140129-74786c5f1279', ...],
  ...
}
```

These are currently **Unsplash photo IDs**, assembled into URLs by:

```js
const U = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w||700}&q=65`;
```

### Swapping in your own photos

1. Put your images in `assets/products/` — name them predictably,
   e.g. `jacket-varsity-01.jpg`
2. Change the helper so it stops building Unsplash URLs:
   ```js
   const U = (id, w) => `assets/products/${id}.jpg`;
   ```
   The `w` argument becomes unused; keep the signature so no call site changes.
3. Replace the `POOL` entries with your filenames.
4. `./build.sh`

**Photography spec, so the grid stays even:** square crop, plain light
background, same camera distance and angle for every piece, exported at 1200px
wide, then compressed (see [PERFORMANCE.md](PERFORMANCE.md) for target sizes).

---

## Adding a product

```js
// in _shared/catalog.js, inside RAW
['Terry Half Zip', 'sweatshirt', '340 GSM cotton terry',
  20, 1, 'New', 'nv,bk,sn'],
```

Then `./build.sh`. It now appears in the shop grid, the category counts, the
filters, the wholesale rate card, the calculator dropdown, and has a working
product page at `product.html?p=terry-half-zip`.

Checks before you add:
- `moq` is a realistic minimum for that style
- `poolIndex` exists in that category's pool
- The slug in `SOLD_OUT` only if it really is sold out
- every colour key exists in `PALETTE`

---

## Removing a product

Delete its row and rebuild. Anything linking to its slug will fall back to the
Varsity Bomber Jacket rather than erroring — acceptable for now, but once the
site is live and indexed, a removed product should return a proper "no longer
available" state instead. Noted in [ROADMAP.md](ROADMAP.md).

---

## Data that lives elsewhere

Not everything is in the catalogue. If you're hunting for something:

| Data | Where |
|---|---|
| WhatsApp number, domain, form checks | `_shared/site.js` |
| Size charts and fit blocks | `_shared/sizes.js` |
| The enquiry picker and its message | `_shared/enquiry.js` |
| Quantity slabs, customisation services, FAQs | Inline in `wholesale.html` |
| Contact form topics | `DEPTS` in `about.html` |

After changing anything in `_shared/`, run `./build.sh`.
