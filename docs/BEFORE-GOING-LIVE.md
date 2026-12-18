# Before going live

The owner's name, city, start year, phone and email are real. Invented reviews,
stock levels, labels and service promises have been removed. What is left:

## Must be replaced

| What | Now | Where |
|---|---|---|
| Product photos | Stock photos, marked "Sample photo" on product pages | `PHOTOS` in `_shared/catalog.js`, files in `photos/` |
| Styles, fabrics, colours, minimums | Sample catalogue of 38 styles | `RAW` in `_shared/catalog.js` |
| Web address | `www.sangamuniquecollection.com`, a placeholder | `SITE_URL` in `_shared/site.js` |

## Must be confirmed by the owner

- Clothes are bought directly from the units that make them
- Orders are sent anywhere in India
- Single pieces are sold as well as lots
- Custom labels, colours, printing and packaging can be arranged
- The quantity slabs: 20, 50, 150 and 500 pieces
- The size charts match the actual garments

## Worth adding back once decided

Opening hours, full address, dispatch time, sample charges, payment terms, return
terms, and the minimum for each kind of customisation. The site now says these
are confirmed on WhatsApp.

## When stock changes

List sold-out styles or sizes in `SOLD_OUT` in `_shared/catalog.js`. Put "New",
"Bestseller" or "Hot" in a product's row only when it is true. The matching shop
filters appear by themselves.

## Then

Follow [DEPLOYMENT.md](DEPLOYMENT.md) and the hand checks in [TESTING.md](TESTING.md).
