# Roadmap

> **Background note from an earlier version.** Parts of this describe a cart, prices,
> reviews or business details the site no longer has. For the site as it is now, see
> the [README](../../README.md), [PAGES.md](../PAGES.md) and [BEFORE-GOING-LIVE.md](../BEFORE-GOING-LIVE.md).

Ordered plan for turning a working prototype into a professional live site.

**North star:** this is an online-presence site for a Ludhiana clothing
manufacturer. It exists so wholesale buyers and retail customers can see the
range, understand who we are, and message or call. No cart, no checkout, no
prices. Every item below is weighed against *"does this help a shop owner find
us, trust us, and message us?"*

---

## Where we are

Six pages, all interactive, all verified. WhatsApp, call and directions buttons on
every page. Both forms compose a WhatsApp message from what was typed and open the
chat, so the site is functionally complete without a backend.

The commerce machinery — cart, checkout, coupons, GST and slab maths — was built
and then deliberately removed when the goal narrowed to online presence. The
reasoning is preserved in [BUSINESS-RULES.md](BUSINESS-RULES.md) in case retail
e-commerce is ever wanted.

---

## Phase 1 — Scope change *(done)*

| Change | Status |
|---|---|
| Remove every price from the site | ✅ |
| Remove cart and checkout pages | ✅ |
| Remove the rate card and order calculator | ✅ |
| Quantity slabs described by what they unlock, not by % off | ✅ |
| Floating WhatsApp / call / directions buttons on all six pages | ✅ |
| Enquiry buttons carry style, colour, size and quantity into WhatsApp | ✅ |
| Both forms compose a WhatsApp message and open the chat | ✅ |

---

## Phase 2 — Foundation, SEO and accessibility

The highest-leverage work left on the list.

**Refactor**
- Extract CSS to `assets/site.css` — removes the duplication across six files and
  makes it cacheable between pages
- Extract the contact block and the `waSend` / `waEnquire` helpers to
  `assets/site.js` so the phone number lives in exactly one place
- Move business details into `_shared/business.js` — one edit instead of six
- Convert `index.html` to the shared catalogue *(it still has its own product
  array — the most dangerous piece of debt in the project)*
- Move test scripts into `tests/`

**SEO** — full detail in [SEO.md](SEO.md)
- Meta description, canonical and Open Graph on all pages
  ← *WhatsApp link previews, the single biggest quick win for a site whose whole
  funnel is WhatsApp*
- Favicon and one 1200×630 OG image per page
- `width`/`height` on all images (fixes layout shift)
- `robots.txt` and a generated `sitemap.xml`
- LocalBusiness schema — **only once the business details are real**
- No Product schema with prices, because there are none; use the manufacturer /
  organisation markup instead

**Accessibility** — full detail in [ACCESSIBILITY.md](ACCESSIBILITY.md)
- Focus styles *(one CSS block, fixes the worst failure)*
- Form labels + autocomplete attributes
- `aria-label`s on icon buttons
- Skip link and `<main>` landmarks
- `prefers-reduced-motion` *(already respected by the contact buttons)*
- Live regions for the toast and filter counts

---

## Phase 3 — Sharpen the enquiry funnel

The WhatsApp plumbing is in. What is left is measuring and improving it — see
[WHATSAPP-INTEGRATION.md](WHATSAPP-INTEGRATION.md).

- Click tracking on every WhatsApp and call button, so enquiry volume is knowable
- A WhatsApp Business account with a catalogue and an away message
- A downloadable rate-card or lookbook PDF as a lead magnet
  *(a catalogue PDF without prices still gets forwarded in trade groups)*
- Wishlist and recently-viewed in `localStorage`, wrapped in try/catch
- A search box — the header button is already there

---

## Phase 4 — The Dye House redesign

Direction decided; see [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md#where-the-design-is-going-dye-house).

1. Build a single preview page — palette, type, buttons, sample card and table
2. **Get approval before touching the other pages**
3. Swap the token block; all pages follow because every colour is a variable
4. Switch to Anek Devanagari or Mukta
5. Add the block-print SVG motif to dividers and empty states
6. Re-verify contrast ratios against the new palette

---

## Phase 5 — Real content

Owner-dependent. See [BEFORE-GOING-LIVE.md](../BEFORE-GOING-LIVE.md).

- Real business details everywhere — phone, address, email, GSTIN, founder, year
  *(the phone number appears in the contact buttons on all six pages)*
- Real Google Maps link for the shop, replacing the address search
- Real product photography, three sizes, WebP
- Real product names, fabrics, MOQs, stock
- Real testimonials or none
- Honest factory figures

---

## Phase 6 — Launch

See [DEPLOYMENT.md](../DEPLOYMENT.md).

- Buy `sangamunique.com` (+ `.in` defensively)
- Deploy to Cloudflare Pages or Netlify
- DNS, HTTPS, canonical redirect
- Google Business Profile, IndiaMART, TradeIndia
- Search Console + sitemap
- Cloudflare Web Analytics
- Lighthouse mobile run, recorded

---

## Phase 7 — Polish

- Scroll-triggered reveals *(respecting reduced-motion)*
- Skeleton loaders for image-heavy grids
- Dark mode
- Page transitions
- Micro-interactions on add-to-cart

---

## Deliberately not doing

| | Why |
|---|---|
| Account / login | Wholesale buyers phone you; nobody wants another password |
| Cart and checkout | Built, then removed — the order channel is WhatsApp and phone |
| Prices on the site | An honest rate depends on the lot size; a posted number would be wrong for most buyers |
| Payment gateway | WhatsApp + bank transfer is how this trade works, with no fees |
| A framework | Adds weight and dependencies to solve nothing |
| Multi-language | English is fine for Indian B2B online. Typeface choice keeps the door open |
| A CMS | 38 products in one file is easier than any CMS until it isn't |

---

## Effort vs impact

**Do first — small effort, large impact**
- Real phone number and Maps link in the contact buttons
- Open Graph tags *(WhatsApp previews)*
- Focus styles
- Favicon
- Image dimensions

**Do next — larger effort, large impact**
- CSS extraction
- Real photography
- Real business details
- Full accessibility pass
- Google Business Profile

**Later — large effort, moderate impact**
- The redesign
- Dark mode
- Animation polish

**Skip unless asked**
- Account pages
- Payment gateway
- Framework migration

---

## The honest summary

If only three things ever get done: **real business details in the contact
buttons**, **Open Graph tags** so WhatsApp shares look right, and **real
photographs**. The enquiry machinery already works — those three turn it from a
demo into something that wins wholesale enquiries. Everything else is refinement.
