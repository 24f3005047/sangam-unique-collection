# Putting it on Vercel

The site is plain static files. Nothing is built on the server: run
`python tools/build.py` on your computer, commit the result, and push.

## Why the free plan fits

Vercel's [terms](https://vercel.com/legal/terms) (section 4) say the free Hobby
plan is for "personal or non-commercial use". This is a personal project: it sells
nothing, shows no prices, and sends no message to any shop.

**Keep it that way.** What counts is how the site is used, not only what it says.
`tools/check.py` helps: a phone link, a chat with a fixed number, an email link or
a price on any page is reported as a problem. If a real shop ever wants to use this
design for its customers, that needs a paid plan or another host.

## First deployment

1. Push the repository to GitHub.
2. On vercel.com sign in with GitHub, choose **Add New → Project** and import the
   repository. Pick the **Hobby** plan if it asks.
3. Leave the framework preset as **Other** and the build settings empty. Press
   **Deploy**. Vercel serves the `public/` folder, as `vercel.json` says.
4. Compare the address Vercel gives you with `SITE_URL` in `src/data/project.js`.
   If it is different, change `SITE_URL`, run `python tools/build.py`, commit and
   push.

After that, every push to `main` publishes itself.

## What gets published

| File | Purpose |
|---|---|
| `vercel.json` | Serves `public/` as a plain static site, with security headers and long caching for `assets/` |
| `404.html` | Shown for a wrong address |
| `assets/` | Styles, scripts, fonts and icons. Script and style links carry a version, so visitors get changes at once |
| `sw.js` | Keeps opened pages on the visitor's phone. Online visitors still get the newest page |
| `p/` | Small link pages that give a chat the photo of a style |

Everything published is inside `public/`. Your own photos go in
`src/static/photos/`; the build makes them smaller on the way. Save them as JPG, and
give a replaced photo a new name, because phones keep the old one.

## After each deployment, on a real phone

- [ ] Home, Browse, a style and the menu open
- [ ] Put two styles on the list, look at the message, and share it in a chat of your own
- [ ] The link in that message shows a photo and opens the right page
- [ ] Add the site to the home screen, then open it in flight mode
- [ ] A wrong address shows the "Page not found" page
