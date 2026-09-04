# Pages

Feature map of all six pages. Use this to find where something lives.

The site is an **online-presence site**, not a store. There is no cart, no
checkout and no price anywhere. Every page ends in the same three fixed
buttons — WhatsApp, call, directions — and every "Enquire" control opens
WhatsApp with a message already written.

---

## The contact buttons (every page)

Injected identically into all six pages, immediately before `</body>`. Source of
truth is `_shared/contact.html` + `_shared/contact.css`.

| Button | Position | Opens |
|---|---|---|
| Directions | top | Google Maps search for the shop address |
| Call | middle | `tel:+91 98765 43210` |
| WhatsApp | bottom, green | `wa.me` with a general enquiry pre-written |

Fixed at `right:22px; bottom:22px`, stacked in a column, 54px circles (48px below
520px). A tooltip slides out to the left on hover; hidden on mobile. Entrance is
staggered and disabled under `prefers-reduced-motion`. The toast is pushed to
`bottom:78px` on small screens so it never sits under them.

Each page also carries a `WA_NUMBER` constant and two helpers:

```js
waSend(msg)        // opens WhatsApp with an exact message
waEnquire(what)    // wraps `what` in a standard enquiry sentence
```

---

## index.html — Home

The showcase page, built from the original reference mockup.

- Hero: product title, colour swatches, size picker, **Enquire on WhatsApp**
  (sends the chosen colour and size), View details
- Centre stage: blush panel with a translucent "Wholesale & retail · made in our
  own Ludhiana unit · rates on enquiry" badge where the price used to be
- Right rail: "Best Selling" card and a Product / Delivery / Returns accordion
- Value strip: four manufacturing claims
- Category selector: nine chips with live counts, filtering a product grid
- Each card shows the wholesale MOQ and an Enquire button naming that style
- Wholesale summary tiers, enquiry form, footer

**Caveat:** this page still uses its own local product array of 27 items rather
than the shared catalogue. See [ARCHITECTURE.md](ARCHITECTURE.md#known-debt).

---

## shop.html — Catalogue

The main browsing page. 38 products.

**Filters** (sticky sidebar on desktop, slide-over drawer below 980px):

| Filter | Behaviour |
|---|---|
| Category | Checkboxes with live counts |
| Size | S–XXL and 28–36 waist, greyed when out of stock |
| Colour | Swatch grid |
| Collection | New / Bestseller / Hot |
| Availability | In stock only |

There is **no price filter** — there are no prices. Sorts are Most popular,
Newest first, Name A–Z and Top rated.

Grid and list views, 12 per page with pagination, removable filter pills, an
empty state, and deep links (`shop.html#hoodie` opens with that category on).

Every card carries `Wholesale MOQ n pcs` and an **Enquire on WhatsApp** button
that names the style in the message.

---

## product.html — Product detail

Reads `?p=slug` and builds the page from the shared catalogue. Unknown slugs fall
back to `varsity-bomber-jacket`.

- Gallery with thumbnails and a full-screen lightbox with keyboard navigation
- Colour swatches that swap the image; size chips with sold-out states
- **"Rates on enquiry"** where the price block used to be, plus a MOQ pill and a
  line explaining that rates depend on the size of the order
- A quantity stepper that starts at the style's MOQ and steps by it — the number
  is carried into the WhatsApp message, not into a cart
- **Enquire on WhatsApp** (colour + size + quantity) and **Call us**
- Pincode delivery estimate, four accordions, specifications, reviews, related
  styles
- Size guide modal with an inch/centimetre toggle; bottoms get a waist / hip /
  inseam / leg-opening chart instead of the chest chart

---

## wholesale.html — B2B

The most important page for the business goal.

- Hero with capacity stats — MOQ, live style count, monthly capacity, lead time
- Capability strip: own unit, colour matching, private label, double checking
- **Quantity slabs** — four tiers (20–49 / 50–149 / 150–499 / 500+) described by
  what each unlocks, not by a discount percentage. Rates are quoted per order
- Four-step process timeline from enquiry to dispatch
- Six customisation services with their minimum quantities
- Trade terms table — MOQ, mixing, payment, GST, sampling, lead time, freight,
  claims, rate validity
- Eight-question FAQ, including an honest answer to "why are no prices shown?"
- **Enquiry form that composes a WhatsApp message** from the name, business,
  number, city, GSTIN, buyer type, categories, quantity band, customisation and
  message, then opens the chat

The rate card and the order calculator were removed with the pricing.

---

## about.html — Story, factory, stores, contact

- Interactive seven-chapter timeline, 1998 → 2026
- Four factory tabs, each with a spec sheet
- Store locator with a hand-drawn CSS map; clicking a store lights its pin
- Contact cards with copy-to-clipboard
- **Contact form with department routing** — the chosen department becomes the
  subject line of the WhatsApp message, which is composed from the name, phone,
  email, city and message

---

## size-guide.html — Measurements and fit

- Nine category tabs; bottoms swap both the table columns and the diagram
- Interactive SVG garment diagrams linked to the table — hovering a column or
  tapping a legend item highlights both at once
- Inches ⇄ centimetres throughout
- Fit finder: chest, optional height and fit preference in, a recommended size
  out, with the reasoning and the sizes either side
- How to measure, the three fit blocks explained, production tolerances, GSM
  ranges per garment type, and a seven-question FAQ including size-ratio advice
  for shop owners

---

## Removed

| Page | Why |
|---|---|
| `cart.html` | No ordering flow — enquiries go to WhatsApp |
| `checkout.html` | Same; no payment is taken on the site |

Both files are deleted. `build.sh` no longer lists them.

## Never built

| Page | Status |
|---|---|
| Privacy / Terms / Shipping / Refund | Not needed without payments; add if that changes |
| Track Order | Nothing to track — status is a WhatsApp message |
| 404 | Worth adding before launch |
| Account | Deliberately skipped; wholesale buyers phone you |
