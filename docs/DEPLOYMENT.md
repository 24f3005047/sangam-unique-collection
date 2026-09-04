# Deployment

Getting the site from a folder on your machine to a real address, for free.

---

## Domain

**Recommended: `sangamunique.com`**, with `sangamcollection.in` bought
defensively and redirected to it.

Reasoning: `.com` reads as established to a buyer who doesn't know you; `.in` is
cheap, trusted in Indian B2B and worth owning so a competitor can't take it.
Avoid `sangamuniquecollection.com` — too long to say over the phone, which
matters when a shop owner is writing it on a delivery note.

**Where to buy.** Cloudflare Registrar sells at wholesale cost with no renewal
markup — the cheapest honest option, though you must move DNS to Cloudflare
first. Namecheap is straightforward and fairly priced. I'd avoid GoDaddy: cheap
first year, steep renewals, and constant upsells.

Buy for **at least 3 years** if you can. Domain age is a small but real trust
signal, and it saves you from forgetting to renew.

> I haven't checked availability or current pricing — check before you commit.

---

## Hosting

Any of these will host this site free, permanently, with HTTPS and a global CDN.
Ranked for this project:

**1. Cloudflare Pages** — fastest network in India specifically, unlimited
bandwidth on the free plan, and if the domain is already at Cloudflare the DNS is
one click. Best choice.

**2. Netlify** — the friendliest to set up. Drag the folder onto their dashboard
and it's live in thirty seconds. 100 GB/month bandwidth free, which is plenty.
Form handling included, which is genuinely useful here.

**3. GitHub Pages** — free and reliable, but no built-in form handling and
slightly slower from India. Fine if you're already using git.

**Avoid** shared cPanel hosting sold with the domain. You'd pay monthly for
something slower than the free options.

---

## Getting it live — the fast way

**Netlify, no git required, about two minutes:**

1. Sign up at netlify.com
2. Drag the project folder onto the "Deploy" area
3. You get a live URL like `sangam-abc123.netlify.app` immediately
4. Site settings → Domain management → Add custom domain
5. Follow their DNS instructions at your registrar
6. HTTPS turns on automatically within an hour

To update: drag the folder again. That's the whole workflow.

---

## Getting it live — the proper way

Worth the extra half hour because you get version history and one-command deploys.

```bash
cd /path/to/sangam
git init
git add .
git commit -m "Sangam storefront"
git branch -M main
git remote add origin https://github.com/YOURNAME/sangam-site.git
git push -u origin main
```

Then in Cloudflare Pages or Netlify: connect the repo, and set

- **Build command:** `bash build.sh`
- **Output directory:** `.` (the root — there's no build output folder)

Now every `git push` deploys automatically, and every deploy is revertible.

Add a `.gitignore`:

```
node_modules/
*.png
!assets/**/*.png
audit.js
*check*.js
final.js
m.js
k2.js
```

(The `*check*.js` files are the Playwright test scripts — keep them locally, or
move them to a `tests/` folder and commit them properly. See
[TESTING.md](TESTING.md).)

---

## DNS

At your registrar, for a Netlify or Cloudflare Pages site:

| Type | Name | Value |
|---|---|---|
| CNAME | `www` | `your-site.pages.dev` *(or `.netlify.app`)* |
| A / ALIAS | `@` | as your host instructs |

Prefer whichever host's own instructions say — they differ slightly and both
handle the apex-domain case for you.

**Pick one canonical version** — `https://sangamunique.com` *or*
`https://www.sangamunique.com` — and 301-redirect the other. Serving both
splits your SEO signal in half. Both hosts do this in one setting.

DNS takes anywhere from ten minutes to a few hours to propagate. HTTPS
certificates issue automatically once DNS resolves.

---

## Before you flip the switch

- [ ] Work through **[BEFORE-GOING-LIVE.md](BEFORE-GOING-LIVE.md)** completely
- [ ] Real business details everywhere — phone, address, email, GSTIN
- [ ] Fake testimonials removed or replaced
- [ ] Real product photos in place
- [ ] The four policy pages exist
- [ ] "Demo storefront" removed from every footer
- [ ] The checkout demo banner removed or the checkout disabled
- [ ] SEO head tags and OG images on every page ([SEO.md](SEO.md))
- [ ] Favicon in place
- [ ] `robots.txt` and `sitemap.xml`
- [ ] Every form goes somewhere real ([WHATSAPP-INTEGRATION.md](WHATSAPP-INTEGRATION.md))
- [ ] Tested on a real phone on mobile data, not just a desktop browser
- [ ] Lighthouse mobile run

---

## After launch

**Analytics.** Skip Google Analytics — it's heavy, needs a cookie banner under
Indian data rules, and gives you more than you need. Use **Cloudflare Web
Analytics** (free, no cookies, no banner required, one script tag) or **Plausible**
(paid, excellent). What you actually want to know: which pages wholesale buyers
land on, and where they leave.

**Search Console.** Add the property, submit the sitemap, and check it monthly
for what people searched to find you. This is the closest thing to free market
research you'll get.

**Backups.** If it's in git, it's backed up. If you deployed by dragging a folder,
keep a copy somewhere that isn't your laptop.

---

## Costs

| | Free | Paid |
|---|---|---|
| Hosting | Cloudflare Pages / Netlify | — |
| HTTPS | Included | — |
| CDN | Included | — |
| Analytics | Cloudflare Web Analytics | Plausible |
| Domain | — | ~₹800–1,500/year |
| Email at your domain | — | Zoho Mail has a free tier for one domain |

The realistic running cost of this site is the domain and nothing else.
