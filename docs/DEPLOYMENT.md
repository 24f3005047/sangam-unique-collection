# Putting it on Vercel

The site is ready to deploy as it is. The finished website is in `public/`, and
nothing has to be installed. With every deployment Vercel runs `tools/build.py`
once more, only to put the address it gave the project on the pages. If that step
cannot run, `public/` goes online as it is in the repository.

## Why the free plan fits

Vercel's [terms](https://vercel.com/legal/terms) (section 4) say the free Hobby
plan is for "personal or non-commercial use". This is a personal project: it sells
nothing, shows no prices, and sends no message to any shop.

**Keep it that way.** What counts is how the site is used, not only what it says.
`tools/check.py` helps: a phone link, a chat with a fixed number, an email link or
a price on any page is reported as a problem. If a real shop ever wants to use this
design for its customers, that needs a paid plan or another host.

## First deployment

1. **Push to GitHub.** `git status` should say "nothing to commit" and "up to date
   with 'origin/main'".
2. **Sign in at vercel.com with the GitHub account that owns this repository**, and
   leave the repository public. From a private one, the Hobby plan deploys only
   commits made by the owner of the Vercel account.
3. Choose **Add New → Project** and import `sangam-unique-collection`.
4. **Change nothing** on the settings page. Framework Preset is "Other", and
   `vercel.json` already holds the build settings.
5. Press **Deploy**.

That is all. Shared links, the sitemap and the QR code on the poster get the right
address by themselves, and every push to `main` publishes itself. After renaming the
project or adding a domain of your own, deploy once more so the pages learn the new
address.

## If something goes wrong

| What you see | What to do |
|---|---|
| Vercel refuses the deployment because of the commit author | This happens only with a private repository. Make it public, or make sure every commit comes from the GitHub account connected to Vercel: compare `git log -1 --format=%ae` with the emails in your GitHub settings, and add the missing one there |
| The home page shows a 404 error | In the project's settings, Root Directory must be empty and Output Directory must not be overridden |
| A change does not show | Open the deployment on Vercel and read its build log. If it says "Not built here", the lines above that say what is wrong, and `python tools/build.py` on your computer says the same |
| A picture from another website does not show | The site may load pictures only from itself and Unsplash. Add the address to `img-src` in `vercel.json`, or put the file in `src/static/photos/` |
| A shared link shows no picture, or the code on the poster opens a wrong address | In the project's settings on Vercel, under Environment Variables, allow access to the System Environment Variables and deploy again. Or type the address in `SITE_URL` in `src/data/project.js`, run the build, commit and push |

## What gets published

Only `public/`. The sources, guides and tools stay in the repository.

| File | Purpose |
|---|---|
| `vercel.json` | Builds and serves `public/`, sets the headers below, and keeps `assets/` in the browser for a year |
| `404.html` | Shown for a wrong address |
| `assets/` | Styles, scripts, fonts and icons. Script and style links carry a version, so visitors get changes at once |
| `sw.js` | Keeps opened pages on the visitor's phone. Online visitors still get the newest page |
| `p/` | Small link pages that give a chat the photo of a style |

The headers in `vercel.json` protect visitors. The most important one, the
Content-Security-Policy, lets the pages load files only from this website and
pictures from Unsplash, and **stops their scripts from sending data to any other
website**. So the browser itself keeps the promise on the privacy page.

Your own photos go in `src/static/photos/`. Run `python tools/build.py` on your
computer before you push them: it makes the small copies in `public/`, and Vercel
uses those. Save photos as JPG, and give a replaced photo a new name, because phones
keep the old one.

## Free plan limits

100 deployments a day and 100 GB of traffic a month. The whole website is about
2 MB, and the photos come from Unsplash, so this project stays far below both.

## After each deployment, on a real phone

- [ ] Home, Browse, a style and the menu open
- [ ] Put two styles on the list, look at the message, and share it in a chat of your own
- [ ] The link in that message shows a photo and opens the right page
- [ ] Add the site to the home screen, then open it in flight mode
- [ ] A wrong address shows the "Page not found" page
- [ ] `/poster.html` shows no warning, and its code opens the website
