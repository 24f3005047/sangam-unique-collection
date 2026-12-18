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

You need only Python 3. Run this in the project folder, then open
<http://localhost:8000>:

```bash
python -m http.server 8000 --directory public
```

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
small page in `public/p/` that carries its photo. Messages are always in English, even
when the customer reads the site in Hindi.

## Project structure

```
src/                  What you edit
  data/                 business.js (phone, web address), catalog.js (products),
                        sizes.js (size charts), hindi.js (Hindi words)
  pages/                One folder per page, with its .html, .css and .js
  layout/               Top, header and footer shared by every page
  styles/               Shared look: base, parts, dark theme and effects
  scripts/              Shared behaviour: enquiry picker, My list, search, language
  static/               Copied as they are: fonts, icons, offline support, photos

public/               The finished website. Made by the build, never edit it
tools/                build.py makes public/, check.py looks for mistakes
docs/                 Guides. Old notes are in docs/archive/
vercel.json           Hosting settings
CHANGELOG.md          What was built, in order
```

Only `public/` goes online.

## Making a change

1. Edit a file in `src/`.
2. Run the build. It updates `public/` and reports broken links or missing files:

   ```bash
   python tools/build.py
   ```

3. Look at the result in the browser, then commit `src/` and `public/` together.

| To change | Edit |
|---|---|
| Phone number, email, web address | `src/data/business.js` |
| Products and their photos | `src/data/catalog.js`, photos in `src/static/photos/` |
| Size charts | `src/data/sizes.js` |
| Hindi words | `src/data/hindi.js` |
| Words or look of one page | its folder in `src/pages/` |
| Menu and footer | `src/layout/header.html`, `footer.html` |
| Colours and shapes | `src/styles/base.css`, dark theme in `ui.css` |

When you change English words on a page, change the same words in `hindi.js`, or
Hindi readers see that line in English.

## Hosting

Static files on Vercel. There is no build on the server: Vercel serves the
committed `public/` folder. Its free plan is meant for non-commercial use.
Details: [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

## Documentation

| Document | What's in it |
|---|---|
| [BEFORE-GOING-LIVE.md](docs/BEFORE-GOING-LIVE.md) | **Checklist of everything left before launch** |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | Vercel, domain, going live |
| [DATA-MODEL.md](docs/DATA-MODEL.md) | Adding products and photos |
| [PAGES.md](docs/PAGES.md) | Page by page, with address options |
| [TESTING.md](docs/TESTING.md) | What to check after a change |
| [FUTURE-FEATURES.md](docs/FUTURE-FEATURES.md) | What to build next |
| [CHANGELOG.md](CHANGELOG.md) | What was built, in order |

[`docs/archive/`](docs/archive/) holds background notes from earlier versions,
when the site had a cart and prices.

## Tech

Plain HTML, CSS and JavaScript. No framework and no packages to update. The
build needs only Python 3. A clothing supplier's website should still work in
five years without anyone maintaining it.
