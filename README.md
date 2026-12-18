# Sangam Unique Collection: website

The website of a Lucknow clothing supplier (owner Manoj Verma, started 2021),
selling wholesale and retail: t-shirts, baggy tees, shirts, hoodies,
sweatshirts, jackets, lowers, cargos and shorts.

**It is for looking and asking, not for paying.** Customers look at the clothes,
choose colour, sizes and quantity, and ask the rate on WhatsApp. There is no
checkout and there are **no prices anywhere**, because the rate depends on the
quantity.

> **Status: nearly ready.** The product list, its photos and the web address are
> still placeholders. Read [`docs/BEFORE-GOING-LIVE.md`](docs/BEFORE-GOING-LIVE.md)
> before publishing.

## Start it on your computer

Nothing to install. Run this in the project folder, then open
<http://localhost:8000>:

```bash
python -m http.server 8000
```

Opening `index.html` with a double click also works, except for the offline copy.

## What customers can do

- Browse 38 styles with search (English, Hindi, common spelling mistakes), filters and sorting
- Choose colours and sizes, and send the enquiry on WhatsApp with a link that shows the photo
- Collect several styles in **My list** and ask all the rates in one message
- Open that list as an **order sheet**, a page with photos and a colour by size table
- Let the website split a total, such as 90 pieces, over the sizes
- Find their size with the fit finder, in inches or centimetres
- Save the whole range as a **PDF catalogue**
- Read everything in **English or Hindi**, in a light or dark theme
- Heart styles, see what they looked at last, and repeat their last enquiry
- Add the website to the phone's home screen. Pages they have opened work without internet

## How a rate enquiry looks

```
Hello Sangam Unique Collection, please send me the rate for:

Zipper Hoodie (SUC-HOO-1105)
Navy: size M x 2
Black: size S x 10, size M x 20, size L x 30
Total: 62 pieces

<link to the product>
```

A website cannot attach a picture to a WhatsApp chat. The photo comes from the
link preview, so it appears only once the site is online. Each product has a
small page in `p/` that carries its photo. Messages are always in English, even
when the customer reads the site in Hindi.

## Files

```
index.html            Home: the clothes rail, how it works, range, enquiry form
shop.html             All styles with search, filters and sorting
product.html          One style (product.html?p=slug)
wholesale.html        Quantity slabs, services, questions, enquiry form
catalogue.html        The whole range, made for printing or saving as PDF
list.html             Order sheet, opened from the link in a list enquiry
size-guide.html       Measurements and fit finder
about.html            The business, contact details, contact form
privacy.html          What the website keeps, and a button to clear it
404.html              Shown for a wrong address

_shared/              The sources. Edit these
  head, header, footer.html   Top and bottom of every page
  catalog.js                  Products, categories, colours, photos
  sizes.js                    Size charts
  garments.js                 The drawn clothes and category icons
  site.js                     WhatsApp number, web address, form checks, cards
  enquiry.js                  Colour and size picker
  list.js, search.js          My list, and the search box
  lang.js                     English and Hindi switch
  ui.js, ui.css               Dark theme and effects
  base.css, parts.css         The look
  theme.js                    Picks light or dark before the page is drawn
  build.py                    Puts it all together

assets/               Made by build.sh, except hi.js (Hindi words), fonts and icons
p/                    Made by build.sh: one small page per product for photo previews
sw.js                 Keeps opened pages for use without internet
manifest.webmanifest  Name and icon for "Add to home screen"
vercel.json           Hosting settings
check.py              Finds broken links and forgotten builds
docs/                 Documentation
```

## Editing

| To change | Edit |
|---|---|
| Products, or add real photos | `_shared/catalog.js` |
| WhatsApp number in messages, web address | `_shared/site.js` (`WA_NUMBER`, `SITE_URL`) |
| Menu, footer, phone number in the footer | `_shared/header.html`, `_shared/footer.html` |
| Words of one page | that page, outside the `<shared:...>` blocks |
| Hindi words | `assets/hi.js` |
| Size charts | `_shared/sizes.js` |
| Colours and shapes | `_shared/base.css`, dark theme in `_shared/ui.css` |

**After every change:**

```bash
./build.sh
python check.py
```

Never edit `assets/site.css`, `assets/site.js`, `p/` or the `<shared:...>`
blocks inside a page. `build.sh` writes over them. A new phone number also needs
a search through the project, because call links hold it too.

When you change English words on a page, change the same words in
`assets/hi.js`, or Hindi readers see that line in English.

## Hosting

Static files on Vercel with no build step on the server: run the two commands
above, commit and push. Vercel's free plan is meant for non-commercial use.
Details: [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

## Documentation

| Document | What's in it |
|---|---|
| [BEFORE-GOING-LIVE.md](docs/BEFORE-GOING-LIVE.md) | **Everything still to be replaced or confirmed** |
| [PAGES.md](docs/PAGES.md) | Page by page, with address options |
| [DATA-MODEL.md](docs/DATA-MODEL.md) | Adding products and photos |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | Vercel, domain, going live |
| [TESTING.md](docs/TESTING.md) | What to check after a change |
| [FUTURE-FEATURES.md](docs/FUTURE-FEATURES.md) | What to build next |
| [CHANGELOG.md](docs/CHANGELOG.md) | What was built, in order |

The other files in `docs/` are background notes from earlier versions, when the
site had a cart and prices. Each says so at the top.

## Tech

Plain HTML, CSS and JavaScript. No framework and no packages to update.
`build.sh` and `check.py` need only Python 3. A clothing supplier's website
should still work in five years without anyone maintaining it.
