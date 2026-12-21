# Changelog

What was built, in order, with the reasoning where it matters.

---

## v0.17 — Pages for Google, real photos, shop poster

- **Every product has its own page** (`zipper-hoodie.html`) with its own title,
  description, photo and product details written into the page, so Google can
  list each style and shared links show the right photo. Old `product.html?p=`
  links forward to the new pages.
- **Hindi for Google:** any address with `?lang=hi` opens in Hindi, and every
  page tells Google about both languages. The sitemap lists both.
- **Photos from a phone are made ready by the build:** turned upright, made
  small in two sizes, and without the location the phone stored in them.
- **Ask for real photos** of any style in one tap, with the colour on screen.
- **Tell me when it's back** for styles that are sold out in every size.
- **Winter wear and summer wear** on the home page, in the shop and in search.
- **Share** a filtered shop list or a selection of the catalogue as a link.
- **Shop poster** (`poster.html`): an A4 poster with QR codes for the website and
  WhatsApp, made by the build. The codes were checked with a QR reader.
- Search finds the denim styles for "jeans" and "जींस".
- **Fixed:** the photo grows into the product page again; the shop's tab title
  follows the list; a favicon for browsers that ask for one; screen readers get
  a heading above the shop results.

---

## v0.16 — Clear project structure

- Sources in `src/`, the finished website in `public/`, scripts in `tools/`, old
  notes in `docs/archive/`. Only `public/` is published.
- Each page has its own folder with separate HTML, CSS and JavaScript files.
- Phone, email and web address are set once, in `src/data/business.js`.
- One command, `python tools/build.py`, builds and checks. It replaces `build.sh`.
- The website itself is unchanged.

---

## v0.15 — New design, My list, Hindi and catalogue

- **New design** on every page, led by a clothes rail drawn in code. Own fonts
  stored in the project, so pages no longer wait for another website.
- **My list**: collect styles, ask all rates in one message. The message links
  to an **order sheet** with photos and a colour by size table.
- **Hindi**, with a switch at the top of every page. WhatsApp messages stay in English.
- **Catalogue page** that saves as a three page PDF.
- **Search box** on every page. It forgives spelling and knows Hindi and everyday names.
- **Product page**: swipe photos, full screen view, several colours in one
  enquiry, a size split helper, repeat last enquiry, recently viewed styles.
- **Phone**: a bar at the bottom for home, shop, search, list and WhatsApp. Can be
  added to the home screen, and opened pages work without internet.
- **Privacy page** with a button that clears everything kept on the device.
- **Under the hood**: styles and scripts moved from inside each page to two
  shared files. Header and footer have one source. `build.sh` now runs
  `_shared/build.py`, and `sitemap.xml` lists every product.
- **Replaced** three sample photos: one showed a swear word, two showed the wrong
  kind of garment.
- **Fixed**: "t shirt" also found sweatshirts; a phone's header was wider than a
  320 px screen in Hindi.

---

## v0.14 — Dark theme and modern touches

- **Theme switch** at the top right of every page. It follows the visitor's
  device until they choose, then remembers.
- **Hold to send** on all three enquiry forms. Sends on letting go, because
  phones only open WhatsApp at that moment. A second tap or the keyboard also
  works, for anyone who cannot hold.
- **Hearts** save styles on the visitor's device. The shop has a Saved list.
- WhatsApp buttons turn into a progress ring while WhatsApp opens; the Enquire
  button leans towards the mouse; the selected tab pill glides; the menu and the
  enquiry box grow out of their buttons; the shop search opens from an icon;
  photos fade in over a placeholder; cards tilt with the mouse or the scroll.
- No libraries. Everything stays still for visitors who ask for reduced motion.
- **Fixed:** an empty filter tag appeared on the shop page after a reload; small
  orange text and style counts were too faint; the logo was off-centre.

---

## v0.13 — Honest content, checked forms, easier on a phone

- **Removed** invented reviews, ratings, sales counts and company history. Real
  owner, city and start year added.
- **Removed** invented stock levels, "Hot", "New" and "Bestseller" labels, the
  popularity order, and promises nobody had confirmed (dispatch days, claim
  periods, customisation minimums, opening hours). Product pages mark stock
  pictures as "Sample photo". The pincode box now asks on WhatsApp instead of
  saying yes to every pincode.
- **Forms** refuse fake names, numbers and junk text, and require a city. A note
  says the website does not store the details.
- **Shop** has a search box and remembers filters, page and search in the
  address, so Back returns to the same list.
- **Fixed:** sold-out photos and the home bestseller card were not clickable;
  fabric names were lowercased; closed pop-ups could be reached by keyboard;
  grey text was too faint; filter controls were too small for a finger; minimum
  order wording disagreed with the catalogue.
- **Added** `og-cover.jpg` and `check.py` (replaces `vcheck.js`, which only ran
  on another computer).

---

## v0.12 — Ready for Vercel

- `vercel.json` and `.vercelignore`: plain static deployment that publishes the
  website only, not the docs or build files.
- A `404.html` page.
- Changing `SITE_URL` and running `./build.sh` now moves every page, the sitemap
  and `robots.txt` to the new address.
- Product link pages no longer depend on the domain.

---

## v0.11 — Ask the rate with colour, sizes and photo

- **One enquiry picker** behind every Enquire button and on the product page:
  colour, quantity for each size, from 1 piece. The message carries the style
  code, the quantities and a product link.
- **Link pages in `p/`**, one per product, so WhatsApp previews the right photo.
- **One place** for the WhatsApp number and domain (`_shared/site.js`) and for
  size charts (`_shared/sizes.js`).
- **Fixed:** shop page spacing, cut-off filter drawer, menu button (now opens a
  menu), stray home page CSS, phone number validation, product size charts not
  matching the fit, size guide stale results and height reading, fit card
  figures, home footer links, filter groups reopening, idle toast peeking on
  phones, About page directions.
- **Removed** the wishlist hearts (nothing was saved) and the Tweet / Pin It
  buttons. Share now shares or copies a real link.

---

## v0.10 — One catalogue, a form that works, and a site that can be found

Three things were true of v0.9 that shouldn't have been.

**The home page form didn't send anything.** It called `preventDefault()`, showed
"Enquiry sent ✓" and stopped. Its inputs didn't even have `id`s. A wholesale
buyer could fill it in on the most-visited page of the site and nobody would ever
hear from them. It now composes a formatted message and opens WhatsApp, the same
way the wholesale and contact forms already did.

**The home page had its own product list.** 27 hardcoded styles against the
shared catalogue's 38, so editing `_shared/catalog.js` changed every page except
the one most people land on. `index.html` now carries the `/*__CATALOG__*/`
marker like the rest, `build.sh` injects into all six pages, and the home grid
renders the same 38 styles as the shop. This was debt item #1 in ARCHITECTURE.md.

**Nothing was findable or shareable.** No description, no Open Graph, no
canonical, no favicon, no structured data, no sitemap. All six pages now carry a
full head block; the home and about pages describe the business as
`ClothingStore` JSON-LD and the product page emits `Product` data for whichever
style loaded. Added `sitemap.xml` and `robots.txt`. One gap remains on purpose:
`og:image` points at `/og-cover.jpg`, which still has to be made — see
BEFORE-GOING-LIVE.md.

### Also

- **Prices removed from the data, not just the pages.** The catalogue still
  carried `retail`, `mrp` and `wholesale` columns and an `inr()` formatter that
  nothing called — dead weight on a site whose whole premise is that rates are
  quoted per lot. `RAW` rows went from 14 fields to 11. `moq` stays: a minimum
  order quantity is a fact about a style, not a price.
- **Accessibility now actually passes what the doc claimed.** Every form control
  is bound to a label, every button has an accessible name, all six pages have a
  `<main>` and a skip link, and colour swatches are grouped and report
  `aria-pressed`. Measured in the browser, not estimated: 0 unnamed buttons and
  0 unlabelled fields across the site.
- **`autocomplete` on every form field**, so phones fill in name, number and city.
- **Images**: `loading="lazy"` and `decoding="async"` on everything below the
  fold, `fetchpriority="high"` on the two hero images, and `width`/`height` on
  all of them to stop layout shift.
- **A mistyped `?p=` slug no longer lies.** It used to silently show the varsity
  jacket as though that were the style you asked for. It still falls back, but
  now says so and offers the full range.
- **`build.sh` runs on Windows.** It probed for `python3`, which on Windows is
  usually the App Store stub that exits non-zero. It now tests each candidate
  interpreter before using it.

---

## v0.9 — Scope change: presence site, not a store

The brief narrowed. The site is now for **online presence and enquiries**: show
the range, show who we are, make it one tap to message or call. Orders happen on
WhatsApp and on the phone, as they already did.

**Removed every price.** Wholesale rates depend on the size of the lot, so any
number posted on a page is wrong for most buyers. Gone: the price on every card,
the price block on the product page, the price filter and both price sorts, the
38-style rate card, the order calculator, the retail/wholesale toggle, and the
discount percentages on the quantity slabs. The slabs now describe what each tier
unlocks — free size grading, label swap, custom colour, full private label —
which is the part that does not go stale.

**Removed `cart.html` and `checkout.html`.** With no ordering flow there is
nothing for them to do. The cart drawer, the bag icon and the URL-encoded cart
state went with them. `build.sh` no longer lists them.

**Added the floating contact buttons.** Three round buttons fixed at the
bottom-right of all six pages, in a column: directions, call, WhatsApp. Tooltips
slide out on hover, hidden on mobile; the entrance stagger is disabled under
`prefers-reduced-motion`; the toast moves to `bottom:78px` on small screens so it
never sits underneath them. Source in `_shared/contact.html` and
`_shared/contact.css`.

**Made every enquiry path actually work.** `waSend()` and `waEnquire()` are on
every page. A card's Enquire button names the style. The product page sends the
style, colour, size and quantity. The wholesale form composes a full enquiry —
name, business, number, city, GSTIN, buyer type, categories, quantity band,
customisation, message — and opens the chat. The contact form does the same with
the chosen department as the subject line. Nothing needs a backend.

**Fixed on the way through:** a leftover `drawCart()` call in the shop page's
render loop (a console error on every filter change), a "-45% Off" badge and a
"Biggest discount" sort that survived the price removal, dead footer links to
policy and tracking pages that do not exist, and the product page's quantity
starting at 1 while the hint said it stepped by 20.

---

## v0.8 — Size guide + documentation

**Added `size-guide.html`**

Nine category tabs, each with its own fit block. Bottoms swap both the table
columns (waist / hip / inseam / leg opening) and the diagram. Inches ⇄
centimetres throughout.

Interactive SVG garment diagrams — hovering a table column or tapping a legend
item highlights the measurement in the table *and* on the drawing at the same
time. Inline SVG, so no load cost.

A fit finder that takes chest, optional height and fit preference, recommends a
size, explains the reasoning, highlights the matching table row and offers the
sizes either side.

Plus: how-to-measure steps, the three fit blocks explained, production tolerances
(±0.5″ chest, 8-piece audit per 100, 2–3% shrinkage), GSM ranges per garment
type, and a seven-question FAQ including size-ratio advice for shop owners.

**Fixed — fit finder was two sizes wrong.** The first version added ease on top
of blocks that already included ease, recommending XL for a 40″ chest on a
t-shirt. Rewrote it as a two-step model: add the *block's* ease to find the
natural size, then shift whole sizes for preference. Now returns L regular, M
snug, XL relaxed. Verified across eleven cases.

**Added `BEFORE-GOING-LIVE.md`** — every invented detail with the files it
appears in.

**Added the full `docs/` set** — architecture, data model, business rules, pages,
design system, code conventions, testing, SEO, accessibility, performance,
deployment, WhatsApp integration, roadmap, future features, this changelog.

---

## v0.7 — Checkout

**Added `checkout.html`** — four steps plus confirmation.

Address step with real validation that blocks progress and names the specific
problem. Pincode lookup across 21 city prefixes that fills city and state and
computes a delivery date. GSTIN field appears in wholesale mode.

Delivery step with real dates from the pincode. Payment step with rules that are
enforced, not decorative: COD disappears above ₹5,000 stating the order value,
and is off entirely for wholesale, which swaps the whole set to NEFT / UPI /
cheque and shows the 40% advance split. The card field formats as you type,
detects the brand and runs a Luhn checksum.

Review step with edit links back to each step and a terms gate. Confirmation with
an order number, a four-stage timeline and a full summary.

A visible banner states nothing is submitted, stored or charged.

**Fixed — `.done` class collision.** The confirmation pane's `.done` class also
matched the stepper's completed steps, injecting 116px of padding and stretching
the header. Found by measuring element heights when a screenshot looked wrong.
Scoped the styles to the pane's id.

---

## v0.6 — Cart

**Added `cart.html`**

Line items with editable colour and size, quantity capped by real stock,
save-for-later and remove. Coupons with enforced rules — wrong mode, unmet
minimum, and automatic removal when an edit makes one stop qualifying. A progress
bar that tracks the ₹999 free-shipping threshold in retail and pieces toward the
next slab in wholesale.

**Design decision — the cart travels in the URL.** Browser storage is unreliable
in the preview environment, so a storage-based cart would appear to work then
silently lose data. Instead the "View bag" button in each drawer encodes the bag
as `cart.html?items=six-pocket-cargo:1:Olive:32`. Works everywhere, no
dependencies. Cost: doesn't survive a refresh. To be swapped for `localStorage`
once hosted.

Totals verified by hand: ₹3,446 subtotal, −₹345 with SANGAM10 → ₹3,101, ₹3,250
with express. Wholesale 60 pieces at 8% → ₹37,540 + ₹3,539 GST = ₹41,079.

**Fixed — select values carried display text.** Size options had values of
`"L — sold out"` instead of `"L"`.

---

## v0.5 — About & contact

**Added `about.html`**

Interactive seven-chapter timeline 1998 → 2026. Four factory tabs each with a
spec sheet. Store locator with a hand-drawn CSS map where clicking a store lights
its pin. Contact cards with copy-to-clipboard and a form with department routing —
"Complaint" visibly routes to the founder rather than a general inbox.

Added About to the nav on all pages and normalised the header to
Home · Shop · Wholesale · About everywhere.

---

## v0.4 — Wholesale

**Added `wholesale.html`** — the most important page for the business goal.

A live rate card of all 38 styles showing MRP, retail and all four slab rates,
searchable and filterable, with the selected slab's column highlighted.

An order calculator that works out the slab from the *total* order — so mixing
styles to reach a tier actually works — applies the discount, and adds GST at the
correct rate per item (5% up to ₹1,000, 12% above). Tells you how many more
pieces reach the next slab.

Verified against hand calculation: 180 pieces, ₹1,02,900 base, ₹15,420 discount,
₹4,374 GST, ₹91,854 total. Exact match.

Plus capacity stats, a four-step process timeline, four tier cards, six
customisation services with their own minimums, a trade terms table, a
seven-question FAQ and an enquiry form that pre-fills from the calculator.

---

## v0.3 — Shop

**Added `shop.html`** and grew the catalogue from 27 to 38 products.

Filters: category, size (correctly showing S–XXL alongside 28–36 waist), colour,
price, collection and stock. All combine, all produce removable pills. Six sort
orders, grid ⇄ list view, 12-per-page pagination, empty state.

**Structural change — the shared catalogue.** Product data moved into
`_shared/catalog.js` with `build.sh` injecting it into every page. Product cards
now carry their slug in the URL, so `product.html?p=six-pocket-cargo` builds that
product's page — name, prices, MOQ, colours, stock, gallery, specs and even a
waist-based size chart for bottoms.

**Fixed — sold-out hero product.** A rule marking every 9th product sold out
caught the Varsity Bomber Jacket, the home page hero. Changed the rule to target
the four lowest-popularity styles instead.

---

## v0.2 — Product detail

**Added `product.html`**

Gallery with thumbnails and a full-screen lightbox with keyboard navigation.
Colour swatches that swap the image, size chips with sold-out states disabled,
live stock line, quantity capped at real stock. Size guide modal with unit
toggle. Pincode delivery checker. Four accordions, specifications, reviews with a
rating breakdown, related products.

---

## v0.1 — Home

**Added `index.html`** — single-page storefront from the reference mockup.

Purple → magenta gradient backdrop, floating white card, script wordmark, blush
product stage, peach best-selling card, black pill buttons.

The Retail / Wholesale toggle established the pattern that runs through the whole
site: prices switch, MRP struck-through becomes an MOQ badge, "Add to Cart"
becomes "Add lot of 20", and the cart adds in full lots.

Category selector with nine chips filtering a product grid, wholesale pricing
tiers, enquiry form, cart drawer.

**Note:** this page still uses its own local product array rather than the shared
catalogue — it predates it. The most significant piece of technical debt in the
project. See [ARCHITECTURE.md](docs/archive/ARCHITECTURE.md#known-debt).

---

## Verification standard

Every version was checked with Playwright against real pages, and every
calculation was verified against a hand computation rather than trusted from the
code. Current state across all eight pages: **no JavaScript errors, no broken
internal links, no horizontal overflow at 390px.**

Five bugs were caught this way. Three of them were found by looking at
screenshots rather than by assertions — see [TESTING.md](docs/TESTING.md).
