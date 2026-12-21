# Products and photos

Everything the site knows about products lives in **`src/data/catalog.js`**.
Edit that file, run `python tools/build.py`, and all pages update.

---

## The one rule

> Never edit product data inside `public/`. The build overwrites it.

`index.html` uses the shared catalogue like every other page.

## Real photos

Put the files in `src/static/photos/`, then list them in `PHOTOS` in
`src/data/catalog.js`, by product slug and colour key:

```js
'oversized-baggy-tee': {'ol':'photos/baggy-olive.jpg', 'bk':'photos/baggy-black.jpg'},
```

Then run `python tools/build.py`. Picking a colour shows its photo, and its enquiry link
previews it. Until a style is listed it uses placeholder photos, which do not
change with the colour.

The build makes two copies of every JPG: one at most 1200 pixels wide for the
product page, and a `-600` one for cards and lists (`photos/baggy-olive-600.jpg`).
It also turns phone photos the right way up and leaves out what the phone stored
in them, such as where the photo was taken. This needs Pillow
(`python -m pip install pillow`); without it the photos are copied as they are
and the check says so. Made copies are kept in `.cache/`, so the next build is
quick. Do not end a photo's name in `-600`.

When you replace a photo, give the new file a new name: phones keep the old one.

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
[BUSINESS-RULES.md](archive/BUSINESS-RULES.md).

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
`six-pocket-cargo.html`. **Renaming a product changes its slug and
breaks every link to it**, including any a customer has bookmarked or a supplier
has saved. Old links then show the "Page not found" page, so rename only when you must.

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
in `src/data/sizes.js`, a drawing in `src/scripts/garments.js`, its Hindi name in
`src/data/hindi.js`, then add products.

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

For your own photos use `PHOTOS`, see [Real photos](#real-photos) above.

**So the grid stays even:** plain light background, same camera distance and
angle for every piece, the garment in the middle. Save as JPG, about 1200 px wide
and under 200 KB.

---

## Adding a product

```js
// in src/data/catalog.js, inside RAW
['Terry Half Zip', 'sweatshirt', '340 GSM cotton terry',
  20, 1, 'New', 'nv,bk,sn'],
```

Then `python tools/build.py`. It now appears in the shop grid, the category counts, the
filters, the search, the PDF catalogue, and has a working product page at `terry-half-zip.html`.

Checks before you add:
- `moq` is a realistic minimum for that style
- `poolIndex` exists in that category's pool
- The slug in `SOLD_OUT` only if it really is sold out
- every colour key exists in `PALETTE`

---

## Removing a product

Delete its row and run the build. An old link to it then opens another style and
says that the one asked for was not found.

---

## Data that lives elsewhere

Not everything is in the catalogue. If you're hunting for something:

| Data | Where |
|---|---|
| WhatsApp number, domain | `src/data/business.js` |
| Form checks | `src/scripts/site.js` |
| Size charts and fit blocks | `src/data/sizes.js` |
| The enquiry picker and its message | `src/scripts/enquiry.js` |
| Quantity slabs, customisation services, FAQs | `src/pages/wholesale/` |
| Contact form topics | `DEPTS` in `src/pages/about/about.js` |

After changing anything in `src/`, run `python tools/build.py`.
