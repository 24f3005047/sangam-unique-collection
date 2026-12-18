# SEO

> **Background note from an earlier version.** Parts of this describe a cart, prices,
> reviews or business details the site no longer has. For the site as it is now, see
> the [README](../../README.md), [PAGES.md](../PAGES.md) and [BEFORE-GOING-LIVE.md](../BEFORE-GOING-LIVE.md).

The business goal is reaching wholesale buyers, and wholesale buyers find
manufacturers two ways: searching Google, and being sent a link on WhatsApp.

---

## Current state

Audited across all six pages, re-measured in the browser at v0.10:

| | Status |
|---|---|
| `<meta name="description">` | ✅ unique per page |
| Open Graph tags | ✅ title, description, url, type, site_name, locale |
| Twitter Card | ✅ `summary_large_image` |
| `<link rel="canonical">` | ✅ per page |
| Favicon | ✅ inline SVG data URI, no extra request |
| `theme-color` | ✅ `#6d28d9` |
| JSON-LD structured data | ✅ `ClothingStore` on home + about, `Product` on product |
| `sitemap.xml` | ✅ six URLs |
| `robots.txt` | ✅ allows all, points at the sitemap |
| Image `width`/`height` | ✅ on every image except the lightbox (a modal, so no layout shift) |
| `<h1>` per page | ✅ exactly one each |
| `alt` on images | ✅ all present |
| `lang="en"` | ✅ set |
| **`og:image`** | ⚠️ **referenced but the file does not exist yet** — see below |

### The one thing still missing

Every page points at `/og-cover.jpg`, which has not been created. Until a
1200×630 JPEG is placed at the site root, a link shared on WhatsApp shows the
title and description but **no preview image** — which is most of the value on
the channel this business actually sells through. This is the single highest-value
remaining SEO task.

The canonical URLs and the sitemap also hard-code
`https://www.sangamuniquecollection.com`. Change that to the real domain before
launch; it appears in all six pages plus `sitemap.xml` and `robots.txt`.

---

## 1. Head tags — do this first

Every page needs this block. Values change per page; structure doesn't.

```html
<meta name="description" content="150–160 characters, specific to this page.">
<link rel="canonical" href="https://sangamunique.com/wholesale.html">
<meta name="theme-color" content="#0e0e10">

<!-- WhatsApp, Facebook, LinkedIn -->
<meta property="og:type"        content="website">
<meta property="og:site_name"   content="Sangam Unique Collection">
<meta property="og:title"       content="Wholesale Clothing Manufacturer in Ludhiana">
<meta property="og:description" content="Same as the meta description.">
<meta property="og:url"         content="https://sangamunique.com/wholesale.html">
<meta property="og:image"       content="https://sangamunique.com/assets/og/wholesale.jpg">
<meta property="og:image:width"  content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale"      content="en_IN">

<meta name="twitter:card" content="summary_large_image">

<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

**The `og:image` is the single highest-impact tag on this project.** When a shop
owner forwards your link in a WhatsApp group, that image *is* your first
impression. Make one per page at exactly 1200×630, under 300 KB, with the product
and the words "Wholesale from 20 pieces" legible at thumbnail size.

`og:url` and `og:image` must be **absolute URLs**. Relative paths silently fail.

### Suggested per-page values

| Page | Title | Description angle |
|---|---|---|
| index | Sangam Unique Collection — Wholesale & Retail Clothing Manufacturer, Ludhiana | Who you are, what you make, MOQ 20 |
| shop | Shop All — 38 Styles \| Sangam Unique Collection | The range, categories, price band |
| product | *(product name)* — Sangam Unique Collection | Fabric, GSM, colours, sizes, wholesale rate |
| wholesale | Wholesale Clothing Manufacturer Ludhiana — Rate Card & MOQ 20 | **The money page.** Slabs, MOQ, private label, lead time |
| about | About — Clothing Manufacturer in Ludhiana Since 1998 | Story, capacity, factory visit |
| size-guide | Size Guide & Measurement Chart — Sangam Unique Collection | Charts, tolerances, GSM |

Keep titles under ~60 characters and descriptions 150–160.

---

## 2. Structured data — how you win local search

Two schemas matter here.

### LocalBusiness — on the home page and about page

This is what feeds Google's business panel and local pack results for
"clothing manufacturer Ludhiana".

```json
{
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  "name": "Sangam Unique Collection",
  "image": "https://sangamunique.com/assets/og/home.jpg",
  "url": "https://sangamunique.com",
  "telephone": "+91XXXXXXXXXX",
  "email": "hello@sangamunique.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "YOUR REAL STREET",
    "addressLocality": "Ludhiana",
    "addressRegion": "Punjab",
    "postalCode": "141003",
    "addressCountry": "IN"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 0, "longitude": 0 },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    "opens": "09:30", "closes": "18:30"
  }],
  "priceRange": "₹₹"
}
```

> ⚠️ **Do not publish this with the placeholder address, phone or GSTIN.**
> Google cross-checks a business's name, address and phone against other
> listings. Mismatched data doesn't just fail to help — it actively suppresses
> local ranking. Real details or no schema.

### Product — on every product page

Makes listings show price, availability and rating directly in search results.

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Varsity Bomber Jacket",
  "image": ["https://sangamunique.com/assets/products/jacket-varsity-01.jpg"],
  "description": "Fleece body with PU leather sleeves…",
  "sku": "SUC-JAC-1154",
  "brand": { "@type": "Brand", "name": "Sangam Unique Collection" },
  "offers": {
    "@type": "Offer",
    "url": "https://sangamunique.com/product.html?p=varsity-bomber-jacket",
    "priceCurrency": "INR",
    "price": "1249",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  },
  "aggregateRating": {
    "@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "128"
  }
}
```

> ⚠️ **Only include `aggregateRating` once the reviews are real.** Marking up
> invented ratings is a structured-data policy violation and can get the site
> demoted or the rich results removed entirely.

Since `product.html` is generated, this can be built in JavaScript at render
time — Google executes JS, though server-rendered is more reliable. If it matters,
generate static product pages (see [FUTURE-FEATURES.md](../FUTURE-FEATURES.md)).

Also worth adding: **BreadcrumbList** on shop and product, **FAQPage** on
wholesale and size-guide (both already have real FAQ content, which can earn
expanded search results).

---

## 3. Keywords worth targeting

Written for how Indian B2B buyers actually search. Wholesale intent first.

**Primary — the wholesale page should rank for these:**
- clothing manufacturer ludhiana
- hoodie manufacturer india
- t-shirt wholesale supplier ludhiana
- garment manufacturer punjab
- private label clothing manufacturer india
- wholesale clothing supplier low moq

**Secondary — category pages:**
- cargo pants wholesale india · oversized t shirt manufacturer ·
  sweatshirt manufacturer ludhiana · lower manufacturer india ·
  fleece hoodie wholesale

**Long tail — high intent, low competition, easiest wins:**
- clothing manufacturer with 20 piece moq
- private label hoodie manufacturer india minimum order
- wholesale t shirt rate list ludhiana

**Content that would earn these:** the rate card page is already unusually good
SEO material because it answers "what does it cost" — a question most competitors
hide behind an enquiry form. Publishing real rates is a genuine advantage. The
size guide and the tolerance specs are similarly rankable because buyers search
for exactly that.

---

## 4. Local SEO — do not skip this

For a Ludhiana manufacturer this outranks almost everything else on this page.

1. **Google Business Profile** — claim it, use the exact same name, address and
   phone as the site and the schema. Add photos of the actual unit. Post
   occasionally.
2. **IndiaMART, TradeIndia, Justdial** — where Indian wholesale buyers actually
   search. Consistent details across all of them.
3. **Consistent NAP** (name, address, phone) everywhere. Even formatting
   differences weaken the signal.
4. Ask satisfied buyers for Google reviews. Real ones.

---

## 5. Technical files

Both now exist at the root.

**`robots.txt`** allows everything and points at the sitemap. There is nothing
to disallow — the cart and checkout pages were removed when the project became
a presence site.

**`sitemap.xml`** lists the six pages. It does **not** yet list the 38 product
URLs (`product.html?p=slug`), which would take it to ~44 entries. Those pages
are reachable and crawlable from `shop.html`, so this is an optimisation rather
than a gap — the clean way to do it is to generate the sitemap from the
catalogue inside `build.sh` rather than maintaining it by hand.

Remember to replace the domain in both files when the real one is registered.

---

## 6. Fix the layout shift

No image on the site declares `width` and `height`. The browser can't reserve
space, so content jumps as photos load. This is **Cumulative Layout Shift**, one
of Google's Core Web Vitals, and it's measured on real visits.

```html
<img src="..." alt="..." width="600" height="600" loading="lazy" decoding="async">
```

Set the intrinsic dimensions; CSS keeps controlling the display size. Cheap fix,
direct ranking benefit. Also: the first image on a page should **not** be lazy —
it delays your Largest Contentful Paint.

---

## Priority order

1. Head tags with Open Graph on all pages ← *WhatsApp previews, biggest quick win*
2. Favicon and OG images
3. Image width/height attributes
4. LocalBusiness schema — **after** real business details exist
5. Google Business Profile
6. robots.txt and sitemap.xml
7. Product schema — **after** reviews are real
8. IndiaMART / TradeIndia listings
9. FAQPage and BreadcrumbList schema
