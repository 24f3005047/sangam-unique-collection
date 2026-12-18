# Before this site goes live

Everything below is **invented placeholder content**. It's fine while the site is a
prototype, but each item must be replaced with something true before the site is
public — some of it for credibility, some of it for legal and SEO reasons.

Work down the list. Anything marked **MUST** is not optional.

---

## Start here (v0.11)

Set the real domain as `SITE_URL` in `_shared/site.js`, run `./build.sh`, and
after uploading (include the `p/` folder) send yourself one enquiry from a phone
to check the message and photo preview. The number in the recipes below is the
old placeholder; the current one is `919839134898`.

## 0. MUST — The domain, and the social preview image

Added in v0.10, and both are wrong until you change them.

| What | Placeholder | Appears in |
|---|---|---|
| Canonical domain | `https://www.sangamuniquecollection.com` | `<link rel="canonical">` and every `og:url` on all six pages, plus `sitemap.xml` and `robots.txt` |
| Social preview image | `/og-cover.jpg` — **this file does not exist** | `og:image` and `twitter:image` on all six pages |

**Create `og-cover.jpg` (1200×630) and put it in the site root.** Until you do,
a link shared on WhatsApp shows the title and description but no picture — and
WhatsApp is the channel this business actually sells through, so this matters
more here than on a typical site. A clean shot of folded stock with the logo is
enough.

To swap the domain everywhere:

```bash
grep -rl 'www.sangamuniquecollection.com' . --include='*.html' --include='*.xml' --include='*.txt'
```

---

## 1. MUST — Business identity

These appear on the page *and* will go into the SEO schema markup later. Search
engines cross-check a business's name, address and phone against directories; if
they don't match a real listing it actively damages local ranking.

| What | Placeholder currently used | Appears in |
|---|---|---|
| Phone / WhatsApp | `+91 98765 43210` | **all six pages** — see below |
| Email | `hello@sangamcollection.in`, `wholesale@…`, `rajinder@…` | `about` `index` `product` `shop` `wholesale` |
| Street address | `Plot 44, Industrial Area B, Ludhiana, Punjab 141003` | `about` `wholesale`, and the Maps button on all six pages |
| Second address | `Shop 118, Chaura Bazaar, Ludhiana 141008` | `about` |
| GSTIN | `03ABCDE1234F1Z5` | `about` |
| Owner name | `Rajinder Singh` | `about` |
| Year founded | `1998` | `about` `index` `wholesale` |

### The contact buttons — do these first

The three floating buttons at the bottom-right of **every page** are the whole
point of the site, and all three currently point at placeholders. Each page holds
the number in three forms:

| Form | Where | Example |
|---|---|---|
| `tel:+919876543210` | the call button, in the `.fabs` block | no spaces, no dashes |
| `https://wa.me/919876543210?text=…` | the WhatsApp button, in the `.fabs` block | country code, no `+` |
| `const WA_NUMBER = '919876543210'` | the page script | drives every Enquire button and both forms |

Plus the Maps button, which is currently a Google Maps *search* for
`Sangam Unique Collection, Industrial Area B, Ludhiana`. Replace it with the real
share link from your Google Business Profile listing so it opens the exact pin
rather than a guess.

Fastest way to do all of it:

```bash
cd sangam
sed -i 's/919876543210/<your number, country code, no +>/g' *.html
sed -i 's/+91 98765 43210/<your number, as you want it displayed>/g' *.html
# then replace the maps URL in the .fabs block of each page by hand
```

Check afterwards that the call button, the WhatsApp button and one Enquire button
each open the right thing on a real phone — not just on a desktop browser.

**Also check:** the founder's story on `about.html` (the shed on Gill Road, the
₹800 rent, the forty pairs of lowers, the 2020 mask production) is written as
fact. Replace it with what actually happened, or cut it. A story that reads true
but isn't is worse than no story.

---

## 2. MUST — Fake reviews and faces

`about.html` and `product.html` carry testimonials attributed to named people —
Sunil Chaudhary of Surat, Ayesha Khan of Mumbai, Rahul Mehta of Jaipur and
others — with portrait photos pulled from `i.pravatar.cc`, a service that
generates fake faces.

**None of these people exist.** Publishing invented reviews under invented names
is misleading, and in India it also runs against the CCPA's guidelines on fake
reviews. Either replace them with real, permissioned quotes from actual buyers,
or delete the sections entirely. Do not leave them as they are.

Same applies to the review counts and star ratings on every product — they're
generated numbers.

---

## 3. MUST — Product photography

Every product image is hotlinked from Unsplash. They are photographs of *other
people's clothing*, not yours. Two problems: a buyer who receives something
different has a legitimate complaint, and hotlinking means the images can change
or disappear without warning.

All image IDs live in one place: **`_shared/catalog.js`**. Replace the `POOL`
object with paths to your own photos, run `./build.sh`, and every page updates.

**When you shoot:** plain background, even light, the same distance and angle for
every piece. Square crop. Consistency across the grid matters more than any
single photo being beautiful.

---

## 4. MUST — Legal pages

Not yet built. Privacy Policy, Terms of Service, Shipping Policy and Refund /
Returns Policy. Beyond being good practice, **Razorpay and PayU both require
these to be live** before they'll activate a payment gateway on your domain — so
if you ever want online payment, these block it.

---

## 5. Product data

The 38 products in `_shared/catalog.js` are plausible but invented — names,
fabrics, GSM figures, MOQs, stock levels. Replace with your real range.

No prices are shown anywhere on the site, so the rate fields in the catalogue are
unused and nothing on a page can quote a wrong number. The **MOQ per style is
shown**, though, on every card and every product page — check those are the
minimums you actually accept. The four slab bands (20–49 / 50–149 / 150–499 /
500+) are also displayed on the wholesale page; confirm they match how you
actually price.

---

## 6. Factory and capability claims

`about.html` states specific figures: 62 employees, 25,000 pieces a month, 48
lockstitch machines, 12 embroidery heads, 0.9% defect rate, 180+ towns supplied,
1,400 repeat buyers, 12,000 sq ft across two floors.

All invented. Wholesale buyers *do* check these, and an inflated capacity claim
is the kind of thing that loses an order at the factory-visit stage. Use real
numbers, even if they're smaller — a buyer who trusts your numbers will trust
your delivery dates.

---

## 7. Demo behaviour to remove or wire up

- Both forms (wholesale enquiry, contact) **open WhatsApp** with the message
  composed from what was typed. Nothing is stored or emailed. That is by design,
  but it means you only ever see an enquiry if the person taps send in WhatsApp.
- Test both on a real phone before launch — a wrong `WA_NUMBER` fails silently.
- Every page footer reads "Product photos and business details are placeholders
  for now." Remove it once the content above is real.

---

## 8. Not yet built

- SEO: meta descriptions, Open Graph tags (WhatsApp link previews — the single
  biggest win for a site whose funnel is WhatsApp), canonical URLs, favicon,
  sitemap, robots.txt, LocalBusiness schema
- A Google Business Profile listing, so the Maps button opens a real pin and the
  business shows up in local search
- Accessibility: form label associations, accessible names on icon buttons,
  focus styles, skip link, `<main>` landmarks
- Image width/height attributes (prevents layout shift, which Google penalises)
- Shared stylesheet — the CSS is currently duplicated across every page
- A 404 page
- Analytics, with clicks on the WhatsApp and call buttons tracked as conversions

---

## Quick reference: files

```
index.html          Home
shop.html           Catalogue with filters
product.html        Product detail — reads ?p=slug
wholesale.html      Capability, slabs, process, enquiry form
about.html          Story, factory, stores, contact
size-guide.html     Measurements and fit finder

_shared/catalog.js   All 38 products, categories, colours, images
_shared/contact.html The floating WhatsApp / call / directions buttons
_shared/contact.css  Styles for those buttons
build.sh             Injects the catalogue into every page — run after editing it
```
