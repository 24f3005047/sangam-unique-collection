# Sangam Unique Collection

![A rail of drawn clothes with the words: Pick the clothes. Make the list.](src/static/og-cover.jpg)

My personal web project: a clothing catalogue you can play with, about a real
clothing shop in Nishatganj, Lucknow.

> **This is not a shop, and not the shop's website.** It is a personal,
> non-commercial project. The shop does not own it, run it or pay for it, and
> nothing is sold here. The styles are samples, there are no prices and no
> orders, and the messages the site writes are not sent to anybody.

## Start it on your computer

You need only Python 3.9 or newer. Run this in the project folder, then open
<http://localhost:8000>:

```bash
python tools/serve.py
```

It shows the site the way Vercel does: with the same headers and the same
"Page not found" page.

## What it can do

- A **clothes rail** drawn in code: tap a colour and the whole rail changes
- 38 sample styles with **search** that understands Hindi and spelling mistakes,
  filters, sorting, and winter and summer wear in one tap
- **My list**: pick colours and sizes of several styles, or give a total such as
  90 pieces and let the site split it over the sizes
- The list becomes a **ready-written message** that you can copy or share in a chat
  of your own, and a **list sheet** with photos and a colour by size table
- A **size finder** that recommends a size from one measurement and says why
- A **PDF catalogue**, and an A4 **poster** with a QR code for the website
- **English and Hindi**, light and dark. Add `?lang=hi` to any address to open it
  in Hindi
- Works as an app on the phone, and opened pages work without internet
- Forms that check what is typed, with a button you hold instead of tap

## How it is made

Plain HTML, CSS and JavaScript. No framework, no server, no database and no
packages to update. A small Python script joins the parts.

```
src/                  What you edit
  data/                 project.js (web address, your name), catalog.js (sample
                        styles), sizes.js (size charts), hindi.js (Hindi words)
  pages/                One folder per page, with its .html, .css and .js
  layout/               Top, header and footer shared by every page
  styles/               Shared look: base, parts, dark theme and effects
  scripts/              Shared behaviour: size picker, My list, search, language
  static/               Copied as they are: fonts, icons, offline support
    photos/               Your own photos. The build makes them small

public/               The finished website. Made by the build, never edit it
tools/                build.py makes public/, check.py looks for mistakes,
                      serve.py shows the site on your computer,
                      qr.py draws the QR code on the poster
docs/                 Guides
vercel.json           Hosting settings
CHANGELOG.md          What was built, in order
```

## Making a change

1. Edit a file in `src/`.
2. Run the build. It updates `public/` and reports broken links or missing files:

   ```bash
   python tools/build.py
   ```

3. Look at the result with `python tools/serve.py`, then commit `src/` and
   `public/` together.

| To change | Edit |
|---|---|
| Your name in the footer and on the About page | `MADE_BY` in `src/data/project.js` |
| Web address | Nothing to do: Vercel fills it in. On another host, `SITE_URL` in `src/data/project.js` |
| The sample styles and their photos | `src/data/catalog.js`, photos in `src/static/photos/` |
| Size charts | `src/data/sizes.js` |
| Hindi words | `src/data/hindi.js` |
| Words or look of one page | its folder in `src/pages/` |
| Menu and footer | `src/layout/header.html`, `footer.html` |
| Colours and shapes | `src/styles/base.css`, dark theme in `ui.css` |

When you change English words on a page, change the same words in `hindi.js`, or
Hindi readers see that line in English.

## Hosting

Static files on Vercel's free Hobby plan, which is for personal, non-commercial
projects like this one. See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

## Documentation

| Document | What's in it |
|---|---|
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | Putting it on Vercel, step by step |
| [PAGES.md](docs/PAGES.md) | Page by page, with address options |
| [DATA-MODEL.md](docs/DATA-MODEL.md) | Adding sample styles and photos |
| [TESTING.md](docs/TESTING.md) | What to check after a change |
| [FUTURE-FEATURES.md](docs/FUTURE-FEATURES.md) | Ideas for later |
| [CHANGELOG.md](CHANGELOG.md) | What was built, in order |

## Credits

- Photos: [Unsplash](https://unsplash.com)
- Fonts: Anek Latin, Plus Jakarta Sans and Sacramento, under the SIL Open Font
  License (see `src/static/assets/fonts/LICENCE.txt`)
