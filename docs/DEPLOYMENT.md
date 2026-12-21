# Deployment (Vercel)

The site is plain static files. There is no build step on the host: run
`python tools/build.py` on your computer, commit the result, and push.

## Read this first: the free plan

Vercel's [Terms of Service](https://vercel.com/legal/terms) (section 4) limit
the free Hobby plan to "personal or non-commercial use", and say Vercel may
disable Hobby deployments without notice. A clothing business's catalogue is
likely commercial, even with no payments on it. (Checked 2026-12-19.)

The site does not depend on Vercel, so it can move to another static host by
uploading the same files. Check that host's terms before choosing it, and add
the headers from `vercel.json` in its own format.

## First deployment

1. Push the repository to GitHub.
2. At vercel.com, sign in with GitHub, then **Add New → Project** and import
   the repository.
3. Leave the framework preset as **Other** and the build and output settings
   empty. Press **Deploy**.
4. Note the address Vercel gives you (`something.vercel.app`).
5. Put it in `SITE_URL` in `src/data/business.js`, run `python tools/build.py`, commit, push.

After that, every push to `main` publishes itself.

## Using your own domain later

A `.vercel.app` address is free. A custom domain costs money to register but
can be added under **Project → Settings → Domains**. Then change `SITE_URL`
again, run `python tools/build.py`, commit and push.

## What gets published

| File | Purpose |
|---|---|
| `vercel.json` | Serves `public/` as a plain static site, three security headers, and long caching for `assets/` |
| `404.html` | Shown for a wrong address |
| `assets/` | Styles, scripts, fonts and icons. Script and style links carry a version, so visitors get changes at once |
| `sw.js` | Keeps opened pages on the visitor's phone. Online visitors still get the newest page |
| `p/` | Product link pages. They must be committed, or photo previews break |

Everything published is inside `public/`. Real product photos go in
`src/static/photos/`; the build makes them smaller on the way.

## Free plan limits

100 GB of data transfer and 1 million requests a month. Photos are loaded from
Unsplash for now; your own photos will count towards the transfer limit, so keep
each under about 200 KB. Save them as JPG: the PDF catalogue gets very large with
other formats. When you replace a photo, give the file a new name, because phones
keep the old one.

## After each deployment, on a real phone

- [ ] Home, shop, a product and the menu open
- [ ] Send one enquiry and check the message and photo preview
- [ ] Send a list of two styles and open its order sheet link
- [ ] Add the site to the home screen, then open it in flight mode
- [ ] The call, WhatsApp and directions buttons work
- [ ] A wrong address shows the "Page not found" page
- [ ] `/docs/ROADMAP.md` shows "Page not found"
- [ ] Open `/poster.html`, scan both codes with the phone, then print it for the shop

Before telling customers about the site, work through
[BEFORE-GOING-LIVE.md](BEFORE-GOING-LIVE.md).
