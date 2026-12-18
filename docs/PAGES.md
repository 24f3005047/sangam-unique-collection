# Pages

Six pages, each a complete HTML file. Shared code is copied in by `./build.sh`.

| Page | What it does | Address options |
|---|---|---|
| `index.html` | Featured jacket, how to order, categories, product grid, rate-list form | `#enq` opens the form |
| `shop.html` | All styles with search, filters, sort, grid or list view | See below |
| `product.html` | Photos, enquiry picker, size chart, details, related styles | `?p=slug`, `&c=colourkey` |
| `wholesale.html` | Quantity slabs, process, customisation, FAQs, enquiry form | `#enquire` |
| `about.html` | About the business, visiting, contact form | `#contact` |
| `size-guide.html` | Size charts and a fit finder | none |

`404.html` is shown for a wrong address. `p/` holds one generated page per
product; it carries the photo for WhatsApp and forwards to `product.html`.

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

`shop.html#hoodie` also opens one category.

## Forms

All three forms check the details and then open WhatsApp with the message
written out. Nothing is stored by the website. The checks are in
`fieldProblem()` in `_shared/site.js`.

## Theme and effects

Colours that differ between light and dark are tokens at the top of
`_shared/ui.css`. Use `var(--paper)`, `var(--ink)` and `var(--on-ink)` (text on
an `--ink` background) instead of white and black, or dark mode will break.

`_shared/ui.js` holds the effects. Give a form's submit button the class `hold`
and wrap its words in `<span class="hold-t">` to get hold-to-send. Add a group's
id to the list at the bottom of the file to get the gliding pill. `heartHTML()`
makes a heart button. The theme and the hearts are kept in the visitor's own
browser and are never sent anywhere.

## Pop-ups

The size chart, photo viewer and filter panel open and close through
`setPanel(id, open)`, which keeps the keyboard inside the open one and out of
the closed ones. The enquiry box is a `<dialog>`.
