# Sangam Unique Collection — Website

A frontend storefront for a Lucknow clothing supplier (owner Manoj Verma, started 2021) selling **wholesale
and retail**: lowers, sweatshirts, shirts, t-shirts, hoodies, jackets, cargos,
shorts and baggy tees.

**This is an online-presence site, not a shop.** It exists so wholesale buyers and
retail customers can see the range, understand who we are, and get in touch. There
is no cart, no checkout and **no prices anywhere** — wholesale rates depend on the
size of the lot, so every order is quoted individually. Every page carries three
fixed round buttons in the bottom-right corner: **WhatsApp, call, and directions.**
Those are the order channels.

> **Status: prototype.** No backend, no database, no payments. Business details,
> product photos, reviews and factory figures are placeholders.
> **Read [`docs/BEFORE-GOING-LIVE.md`](docs/BEFORE-GOING-LIVE.md) before publishing.**

---

## Quick start

No build step, no dependencies, no server required.

```bash
# just open it
open index.html          # macOS
xdg-open index.html      # Linux
start index.html         # Windows
```

Every page is a self-contained HTML file with its CSS and JS inline. Double-click
and it runs. Keep all files in the same folder so the links between pages resolve.

To serve it locally over HTTP (needed if you later add anything that dislikes
`file://`):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

---

## Files

```
index.html            Home — hero showcase, category selector, product grid
shop.html             Catalogue — 38 styles, sidebar filters, sort, pagination
product.html          Product detail — loads any style via ?p=slug
wholesale.html        B2B — capability, quantity slabs, process, enquiry form
about.html            Story, factory, stores, contact
size-guide.html       Measurements, fit finder, tolerances

_shared/catalog.js    Single source of truth for products, categories, colours
_shared/contact.html  The floating WhatsApp / call / directions buttons
_shared/contact.css   Styles for those buttons
build.sh              Injects the catalogue into all six pages
sitemap.xml           The six pages, for search engines
robots.txt            Allows everything, points at the sitemap
docs/                 Documentation (start with ARCHITECTURE.md)
```

Six pages. `cart.html` and `checkout.html` were removed when the project became a
presence site rather than a store.

## How a rate enquiry works

Every Enquire button opens a picker: colour, then how many of each size (from 1
piece). "Ask rate on WhatsApp" writes this message to the owner's number:

```
Oversized Baggy Tee (SUC-BAG-1035)
Olive: size M x 10, size L x 10
Total: 20 pieces
<link to the product>
```

A website cannot attach a picture to a WhatsApp chat. The photo comes from the
link preview, so it only appears once the site is online. Each product has a
small page in `p/` (made by `build.sh`) that carries its photo.

## Editing

| To change | Edit | Then |
|---|---|---|
| Products, or add real photos (`PHOTOS`) | `_shared/catalog.js` | `./build.sh` |
| WhatsApp number (`WA_NUMBER`), domain (`SITE_URL`) | `_shared/site.js` | `./build.sh` |
| The enquiry picker | `_shared/enquiry.js`, `enquiry.css` | `./build.sh` |
| Size charts | `_shared/sizes.js` | `./build.sh` |

`build.sh` copies the shared files into the pages; never edit a copy inside a
page. The call and WhatsApp buttons and footer links still hold the number as
plain links in all six pages, so a new number needs a find-and-replace too.

See [`docs/DATA-MODEL.md`](docs/DATA-MODEL.md) for the product format. The
catalogue holds **no prices**.

---

## Hosting

Static files, hosted on Vercel with no build step on the server: run
`./build.sh`, commit and push. Note that Vercel's free plan is limited to
non-commercial use. Steps and details: [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

---

## Documentation

| Document | What's in it |
|---|---|
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | How the site is put together and why |
| [DATA-MODEL.md](docs/DATA-MODEL.md) | Product catalogue format, adding products |
| [BUSINESS-RULES.md](docs/BUSINESS-RULES.md) | Every price, discount, tax and stock rule |
| [DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) | Colours, type, components, the planned redesign |
| [PAGES.md](docs/PAGES.md) | Page-by-page reference with URL parameters |
| [BEFORE-GOING-LIVE.md](docs/BEFORE-GOING-LIVE.md) | **Every placeholder that must be replaced** |
| [ROADMAP.md](docs/ROADMAP.md) | Phased plan for what's next |
| [SEO.md](docs/SEO.md) | Meta tags, schema, keywords, local search |
| [ACCESSIBILITY.md](docs/ACCESSIBILITY.md) | Audit results and the fix plan |
| [PERFORMANCE.md](docs/PERFORMANCE.md) | Load speed, images, Core Web Vitals |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | Domain, hosting, DNS, going live |
| [WHATSAPP-INTEGRATION.md](docs/WHATSAPP-INTEGRATION.md) | Wiring the forms to WhatsApp |
| [TESTING.md](docs/TESTING.md) | How every page was verified, how to re-run |
| [CODE-CONVENTIONS.md](docs/CODE-CONVENTIONS.md) | Naming and structure rules |
| [FUTURE-FEATURES.md](docs/FUTURE-FEATURES.md) | Longer-term ideas, sized and prioritised |
| [CHANGELOG.md](docs/CHANGELOG.md) | What was built, in order |

---

## What works today

- WhatsApp, call and directions buttons on every page, fixed bottom-right
- Every "Enquire" button opens WhatsApp with the style, colour, size and quantity
  already written into the message
- All three forms (home rate-list, wholesale enquiry, contact) compose a
  formatted WhatsApp message from what was typed and open the chat — no
  backend needed
- Browsing all 38 styles — same catalogue on every page — with filters for category, size, colour, stock and collection
- Product pages for any style via `product.html?p=slug`
- A size guide with a fit finder that recommends a size and explains why
- Quantity slabs explained without numbers, so nothing on the page can go stale
- Search and share basics: per-page meta descriptions, Open Graph and Twitter
  cards, canonical URLs, a favicon, `ClothingStore` and `Product` structured
  data, `sitemap.xml` and `robots.txt`

## What it deliberately doesn't do

- No prices — rates are quoted per order over WhatsApp or phone
- No cart, no checkout, no payment
- No accounts, no order tracking
- No form posts to a server; WhatsApp is the transport

---

## Tech

Plain HTML, CSS and JavaScript. No framework, no build tooling, no npm
dependencies for the site itself. Playwright is used only for testing.

This was a deliberate choice: the site is small, the hosting is free and static,
and a manufacturer's website should still work in five years without anyone
having to update a dependency tree.
