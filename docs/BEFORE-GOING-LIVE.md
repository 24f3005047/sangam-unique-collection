# Before going live

Tick these off in order. Parts 1 and 2 put the site online for testing. Finish
parts 3 and 4 before giving the address to customers.

The owner's name, city, start year, phone and email are already real.

## 1. Put it online

- [ ] Decide about the plan. Vercel's free plan is for non-commercial use only,
      see [DEPLOYMENT.md](DEPLOYMENT.md)
- [ ] Commit **all** files, new ones included (`git add -A`), and push to GitHub
- [ ] Import the repository on vercel.com, preset **Other**, build settings empty

## 2. Right after the first deployment

- [ ] Put the address Vercel gives you in `SITE_URL` in `src/data/business.js`. Until
      then, Google and the link previews of the main pages point to
      `www.sangamuniquecollection.com`, which is only a placeholder
- [ ] Run `python tools/build.py`, commit and push again
- [ ] Do the phone checks at the end of [DEPLOYMENT.md](DEPLOYMENT.md)
- [ ] Print the shop poster (`/poster.html`) for the counter. Its QR codes use
      `SITE_URL`, so print it only after that is the real address

## 3. Replace the samples

- [ ] Product list: names, fabrics, colours, minimums. All 38 styles are samples
      (`RAW` in `src/data/catalog.js`)
- [ ] Product photos, at least one per style. All are stock photos, and some show
      other brands' prints (`PHOTOS` in `src/data/catalog.js`, JPG files under
      200 KB in `src/static/photos/`)
- [ ] Sold-out styles or sizes, if any (`SOLD_OUT` in `src/data/catalog.js`)

## 4. Owner to confirm, or the line must be changed

- [ ] Clothes are bought directly from the units that make them
- [ ] Orders are sent anywhere in India
- [ ] Single pieces are sold as well as lots
- [ ] Custom labels, colours, printing and packaging can be arranged
- [ ] The quantity slabs: 20, 50, 150 and 500 pieces
- [ ] GST and freight are charged on top of the rate
- [ ] The size charts match the actual garments
- [ ] The suggested size split (1 : 2 : 3 : 2 : 1 from S to XXL) suits the business
- [ ] The Hindi reads the way the shop speaks
- [ ] The Directions button finds the shop. It searches Google Maps for the shop's
      name, so the shop must be listed there. A free Google Business Profile does that

## 5. Can wait until after launch

- [ ] Full shop address and opening hours
- [ ] Return, exchange, payment and delivery terms. The site now says to ask on WhatsApp
- [ ] Photos of the shop and stock for the About page
- [ ] Own domain name. It costs money each year; the `.vercel.app` address is free
- [ ] Submit `sitemap.xml` in Google Search Console, so Google finds every style,
      in English and Hindi

More ideas are in [FUTURE-FEATURES.md](FUTURE-FEATURES.md).

## When stock changes later

List sold-out styles or sizes in `SOLD_OUT`. Put "New", "Bestseller" or "Hot" in
a product's row only when it is true. The matching shop filters appear by
themselves.
