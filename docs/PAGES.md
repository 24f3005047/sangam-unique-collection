# Pages

| Page | What it does | Address options |
|---|---|---|
| `index.html` | Clothes rail by category and colour, how to order, range, enquiry form | `#how`, `#enq` |
| `shop.html` | All styles with search, filters, sort, grid or list view | See below |
| `zipper-hoodie.html` and one page per product | Photos, enquiry picker, real-photos request, details, related and recently viewed styles | `?c=colourkey` |
| `wholesale.html` | Quantity slider, steps, services, questions, enquiry form | `#enquire` |
| `catalogue.html` | The range by category, for printing or saving as PDF | `?cats=hoodie,jacket` |
| `list.html` | Order sheet: photos and a colour by size table | `?l=`, see below |
| `size-guide.html` | Size charts in inches or cm, and a fit finder | `#hoodie` and other category ids |
| `about.html` | The business, contact details, contact form | `#contact` |
| `privacy.html` | What the site keeps, and a button that clears it | none |
| `poster.html` | A4 poster with QR codes for the shop. Not in the menu or on Google | none |

Every page also takes `?lang=hi` or `?lang=en`, which opens it in that language
and remembers the choice. Google is told about both versions of every page.

The product pages are made by the build from `src/pages/product/`, one for each
product, named after it. `product.html?p=slug` was the old address of a product;
it forwards to the product's own page, and `product.html` alone is kept out of
Google. Renaming a product changes its address, so old links then show the
"Page not found" page.

`404.html` is shown for a wrong address. It stands alone, so it has no shared
blocks. `p/` holds a small page per product, and per colour with its own photo;
the enquiry messages link to them, so WhatsApp shows that colour's photo.

## Shop address

The shop keeps its state in the address, so Back works and a filtered list can
be sent as a link: `shop.html?cats=hoodie,jacket&colors=bk&q=zip&sort=az&page=2`.

| Key | Values |
|---|---|
| `cats`, `sizes`, `colors`, `tags` | Comma-separated ids; unknown ones are ignored |
| `stock` | `1` for in stock only |
| `saved` | `1` for the styles this visitor marked with a heart |
| `q` | Search words |
| `sort` | `az`; one from each category in turn when absent |
| `view` | `list`; grid when absent |
| `page` | Page number |

When `cats` holds exactly the categories of a season in `SEASONS`, the page is
titled "Winter wear" or "Summer wear", and the Share button shares the address.

## Order sheet address

The whole list is in the address, so nothing has to be stored on a server:
`list.html?l=zipper-hoodie.bk-Mx10-Lx20.nv-Sx5,denim-shorts.sk-30x12` means
Zipper Hoodie in black (10 M, 20 L) and navy (5 S), and Denim Shorts in sky (12
of size 30). Without `?l=` the page shows the visitor's own list.

## Forms

All three forms check the details and then open WhatsApp with the message
written out. Nothing is stored by the website. The checks are in
`fieldProblem()` in `src/scripts/site.js`.

## What is kept on the visitor's device

| Name in localStorage | Holds |
|---|---|
| `suc-theme` | Light or dark |
| `suc-lang` | English or Hindi |
| `suc-saved` | Hearts |
| `suc-list` | My list |
| `suc-last` | The last enquiry, for "repeat" |
| `suc-seen` | Styles looked at |

None of it is sent anywhere. The button on `privacy.html` clears it. If you add
a new name, describe it on `privacy.html`.

## Hindi

`src/data/hindi.js` is a list of `'English': 'Hindi'`, loaded only when somebody
chooses Hindi. The English side must match the page exactly. Text inside an
element marked `data-notr` (product names, codes) stays as it is. A missing line
stays in English, and nothing breaks.

## Theme and effects

Colours are variables at the top of `src/styles/base.css`, with the dark values in
`src/styles/ui.css`. Use `var(--paper)`, `var(--ink)` and `var(--on-ink)` (text on
an `--ink` background) instead of white and black, or dark mode will break.

Give a form's submit button the class `hold` and wrap its words in
`<span class="hold-t">` to get hold-to-send. Add `data-glide` to a group of
buttons to get the gliding pill. `heartHTML()` makes a heart button.

## Pop-ups

`popup(id, class, label)` in `src/scripts/site.js` makes a `<dialog>`. The enquiry
box, My list, the search box and the photo viewer use it. The shop's filter
panel opens through `setPanel(id, open)`, which keeps the keyboard inside it.
