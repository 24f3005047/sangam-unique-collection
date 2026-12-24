# Sample styles and photos

Everything the site knows about its styles lives in **`src/data/catalog.js`**. They
are samples made up for this project: nothing is for sale, so there are no prices.
Edit that file, run `python tools/build.py`, and all pages update.

---

## The one rule

> Never edit style data inside `public/`. The build overwrites it.

`index.html` uses the shared catalogue like every other page.

## Your own photos

Put the files in `src/static/photos/`, then list them in `PHOTOS` in
`src/data/catalog.js`, by style slug and colour key:

```js
'oversized-baggy-tee': {'ol':'photos/baggy-olive.jpg', 'bk':'photos/baggy-black.jpg'},
```

Then run `python tools/build.py`. Picking a colour shows its photo, and its link in a
message previews it. Until a style is listed it uses photos from Unsplash, which
do not change with the colour.

The build makes two copies of every JPG: one at most 1200 pixels wide for the
page of the style, and a `-600` one for cards and lists (`photos/baggy-olive-600.jpg`).
It also turns phone photos the right way up and leaves out what the phone stored
in them, such as where the photo was taken. This needs Pillow
(`python -m pip install pillow`); without it the photos are copied as they are
and the check says so. Made copies are kept in `.cache/`, so the next build is
quick. Do not end a photo's name in `-600`.

When you replace a photo, give the new file a new name: phones keep the old one.

---

## A row

Styles are defined as compact arrays in `RAW`, then expanded into full objects.
One row:

```js
// [ name, cat, fabric, poolIndex, colourKeys ]
['Varsity Bomber Jacket', 'jacket', 'Fleece body, PU sleeves', 0, 'bk,iv,tn,ol,pl'],
```

| Field | Type | Meaning |
|---|---|---|
| `name` | string | Display name. **The slug is derived from this**, so renaming breaks existing links |
| `cat` | string | Category id, must exist in `CATS` |
| `fabric` | string | The one line shown under the name |
| `poolIndex` | number | Which photo from the category's pool comes first |
| `colourKeys` | string | Comma-separated keys from `PALETTE` |

**Add new styles at the end of `RAW`.** The sample code (`SUC-HOO-1105`) comes from
the position in the list, so a row added in the middle changes the codes of all
rows after it.

---

## What gets computed

`PRODUCTS` is built from `RAW` at load. Each style gains:

```js
{
  i,        // index in RAW
  slug,     // 'varsity-bomber-jacket' — slugify(name)
  img,      // primary photo id
  gallery,  // up to 4 photo ids: primary first, then the rest of the pool
  colors,   // [{key, name, hex}] resolved from PALETTE
  sizes     // [{s}], see below
}
```

### Slugs

```js
slugify('Six Pocket Cargo')  →  'six-pocket-cargo'
```

The slug is the public name of a style: its page is `six-pocket-cargo.html`.
**Renaming a style changes its slug and breaks every link to it.** Old links then
show the "Page not found" page.

### Sizes

Bottoms (`lower`, `cargo`, `short`) get waist sizes `28 30 32 34 36`.
Everything else gets `S M L XL XXL`.

---

## Categories

```js
{id:'tshirt', name:'T-Shirts', words:'tee polo round neck ganji'}
```

Nine of them: `tshirt`, `baggy`, `shirt`, `hoodie`, `sweatshirt`, `jacket`,
`lower`, `cargo`, `short`. The `id` is used in URLs (`browse.html#hoodie`), the
`name` is displayed, and `words` are other names the search should understand.

Adding a category means: add to `CATS`, add a photo pool in `POOL`, a size chart
in `src/data/sizes.js`, a drawing in `src/scripts/garments.js`, its Hindi name in
`src/data/hindi.js`, then add styles.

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

Two-letter keys keep the rows readable. The colour filter on the browse page is
built from whichever keys are actually used by at least one style.

---

## Photos

Grouped by category in `POOL`:

```js
POOL = {
  jacket: ['1591047139829-d91aecb6caea', '1624548140129-74786c5f1279', ...],
  ...
}
```

These are **Unsplash photo IDs**, assembled into URLs by:

```js
const U = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w||700}&q=65`;
```

For your own photos use `PHOTOS`, see [Your own photos](#your-own-photos) above.

**So the grid stays even:** plain light background, same camera distance and
angle for every piece, the garment in the middle. Save as JPG, about 1200 px wide
and under 200 KB.

---

## Adding a style

```js
// in src/data/catalog.js, at the end of RAW
['Terry Half Zip', 'sweatshirt', '340 GSM cotton terry', 1, 'nv,bk,sn'],
```

Then `python tools/build.py`. It now appears on the browse page, in the category
counts, the filters, the search and the PDF catalogue, and has its own page at
`terry-half-zip.html`.

Checks before you add:
- `poolIndex` exists in that category's pool
- every colour key exists in `PALETTE`

---

## Removing a style

Delete its row and run the build. An old link to it then shows the "Page not
found" page.

---

## Data that lives elsewhere

Not everything is in the catalogue. If you're hunting for something:

| Data | Where |
|---|---|
| Web address, your name | `src/data/project.js` |
| Form checks | `src/scripts/site.js` |
| Size charts and fit blocks | `src/data/sizes.js` |
| The size picker and its message | `src/scripts/picker.js` |
| The sizes of the pile (20, 50, 150, 500 pieces) | `PILES` in `src/scripts/list.js` |
| Project facts and questions | `src/pages/project/` |
| Topics of the form | `TOPICS` in `src/pages/about/about.js` |

After changing anything in `src/`, run `python tools/build.py`.
