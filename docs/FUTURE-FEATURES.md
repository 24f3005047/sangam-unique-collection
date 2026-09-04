# Future features

Beyond the roadmap. Nothing here is committed — it's what becomes possible or
sensible as the business grows, with an honest note on when each is worth doing.

---

## When the catalogue outgrows one file

**Static product pages.** Right now every product shares `product.html?p=slug`.
Search engines handle it, but real URLs rank better and share better:

```
/products/varsity-bomber-jacket/
```

`build.sh` can generate one HTML file per product from the catalogue — still no
framework, still static, but each page gets its own title, description, OG image
and Product schema baked in rather than injected by JavaScript.

*Worth doing when:* SEO becomes the main acquisition channel. Probably Phase 3–4.

**A static site generator.** Eleventy is the right one here — it's plain HTML
with includes and loops, no React, and would eliminate the header/footer
duplication entirely. Astro if you eventually want interactive islands.

*Worth doing when:* you're maintaining more than ~15 pages, or the header
duplication has caused a real bug.

**A CMS.** So product edits don't require touching code. Best options for this
setup:
- **Decap CMS** (free, git-backed, lives in the repo, no server) — edits become
  git commits, so nothing new to host
- **Sanity** or **Contentful** free tier — nicer editing, external dependency

*Worth doing when:* someone other than a developer needs to add products.

---

## Commerce, if it ever needs to be real

**Payment gateway.** Razorpay is the standard in India — UPI, cards, netbanking,
EMI, and it settles to a normal current account. Requires a small backend to
create orders and verify signatures (a serverless function is enough), plus the
four legal pages live on your domain.

*Worth doing when:* retail becomes more than a trickle. For wholesale, bank
transfer stays better — no gateway fee on a ₹40,000 order.

**Real inventory.** A Google Sheet as the source of truth is genuinely
underrated: your team edits a familiar spreadsheet, a build step pulls it into
`catalog.js`. No CMS, no database, no monthly fee.

*Worth doing when:* stock levels change often enough that hardcoding them lies to
customers.

**Order storage.** Even without payments, orders placed via WhatsApp could be
logged — Netlify Forms, Airtable, or a Google Sheet via Apps Script.

*Worth doing when:* you lose track of an order.

---

## Wholesale-specific ideas

These serve the actual business goal better than most generic e-commerce
features.

**Downloadable rate card PDF.** Indian B2B buyers ask for one constantly and
forward it in WhatsApp groups. Generate it from the catalogue so it's never out
of date. **This is probably the single highest-value future feature on this list.**

**Buyer-specific pricing.** A link like `?buyer=sharma-garments` that shows
negotiated rates. No login — just an unguessable URL, which is how this trade
already works informally.

**Order history by phone number.** A buyer enters their number and sees past
lots, so a repeat order is one tap. Needs a backend, but a thin one.

**Tech pack downloads.** Per-product PDF with measurements, tolerances and fabric
specs. The size guide already contains most of this content.

**Size ratio calculator.** Buyer enters total pieces and market type, gets a
suggested S/M/L/XL/XXL split. Small feature, genuinely useful, and the FAQ
already gives the advice manually.

**Live production status.** "Your order 1042 is in stitching, dispatch expected
14 Sept." Removes the most common phone call you get.

---

## Content that earns search traffic

The rate card already works as SEO because it answers a question competitors
hide. More in that direction:

- **A journal** — fabric explainers, GSM guides, "how to choose a manufacturer",
  factory posts. Ranks for the questions buyers ask before they're ready to buy.
- **Lookbook / campaign pages** — full-bleed photography, seasonal ranges. Makes
  you look like a brand rather than a supplier.
- **Case studies** — "we produced 2,000 hoodies for X". Powerful social proof
  once you have permission to name buyers.
- **Comparison content** — "cotton vs poly-cotton for Indian summers". High
  intent, low competition.

---

## Technical, when justified

**PWA.** Installable, works offline, an icon on the buyer's home screen. Cheap to
add — a manifest and a service worker. *Worth doing when:* buyers browse
repeatedly. Adds cache-invalidation complexity, so not before.

**Image CDN.** Cloudinary or ImageKit handle resizing, WebP conversion and
delivery automatically. *Worth doing when:* managing three sizes per product by
hand becomes tedious — around 100+ products.

**Search.** Fuse.js gives fuzzy client-side search over 38 products in about 10 KB.
The header already has the button. *Worth doing:* soon, it's cheap.

**Multi-language.** Hindi and Punjabi. The typeface choice in the redesign already
prepares for it. *Worth doing when:* you see real demand — Indian B2B online is
largely English, so this is likely never.

**Dark mode.** Every colour is already a token, so it's one alternate block under
`prefers-color-scheme`. *Worth doing:* Phase 7, cheap.

---

## Marketing plumbing

- **WhatsApp Business API** — automated replies, catalogue sync, broadcast lists.
  Worth it past roughly 50 enquiries a week.
- **Email capture** — a simple "get the rate card" form. Rate cards are a great
  lead magnet in this trade.
- **Instagram feed embed** — clothing sells visually; a live feed keeps the site
  fresh with zero effort.
- **Review collection** — a post-delivery WhatsApp asking for a Google review.
  This is how you replace the fake testimonials with real ones.

---

## Ideas worth being sceptical about

Common suggestions that would probably be mistakes here.

**A chatbot.** Your buyers want WhatsApp with a person, not a bot on a website.

**Infinite scroll.** Pagination is better for a catalogue people compare across.

**A carousel/slider hero.** Nobody clicks past slide one, and it hurts LCP.

**Popups.** Exit-intent, newsletter, spin-to-win — they'd undercut the credibility
this design has.

**AI product descriptions.** They read generic, and specificity is what sells a
manufacturer. "320 GSM cotton fleece, PU sleeves, made in our own unit" beats any
generated paragraph.

**Migrating to React.** Would add weight, dependencies and a build step to solve
problems this site does not have.

---

## If it becomes the main sales channel

At that point, revisit properly:

- Eleventy or Astro, with the catalogue as data
- Generated static product pages with full schema
- Decap CMS for non-technical editing
- Razorpay for retail, WhatsApp kept for wholesale
- A rate-card PDF generated on every build
- Real inventory from a sheet or a small database
- Buyer-specific pricing links
- Plausible analytics with WhatsApp click tracking as the primary conversion

None of that is needed today. The current setup handles this business's actual
volume comfortably, and every dependency added is a thing that can break at 2am.
