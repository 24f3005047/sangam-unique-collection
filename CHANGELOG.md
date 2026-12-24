# Changelog

What was built, in order.

---

## v0.20 — The address fills itself in

- **Vercel puts the project's real address on every page**, in link previews, the
  sitemap and the QR code on the poster. Nothing has to be typed or compared. If
  that step cannot run, `public/` goes online as it is in the repository.
- On Vercel, your own photos are always the small copies from `public/`.
- **Fixed:** the browser could still report an error when it skipped the animation
  between two pages. `tools/serve.py` no longer prints a long error when the browser
  leaves a page early.

---

## v0.19 — Ready to deploy

- **A security policy** in `vercel.json`: pages load files only from this website and
  pictures from Unsplash, and their scripts cannot send data to other websites.
- **`tools/serve.py`** shows the site on your computer with Vercel's headers and
  "Page not found" page, and never an old copy.
- The poster page warns when the site runs on another address than `SITE_URL`.
- A full guide for the first deployment, with what to do when something goes wrong.
- **Fixed:** the sorting box on Browse was squeezed on phones; the note with Undo
  could end up behind the list; a skipped page animation left an error in the
  console; copying a message works where the browser blocks the clipboard.

---

## v0.18 — A personal project

- **The site now is, and says it is, a personal, non-commercial project** about a
  real clothing shop in Lucknow. It is not the shop's website and sells nothing.
- **Messages are shown, not sent.** The site still writes the whole message, but
  opens it on the page, to copy or to share in a chat of your own. The phone
  number, email, map link and call button are gone.
- **Browse** replaces the shop page, and **The project** replaces the wholesale page:
  the slider and pile, the steps, the features, project facts, questions and the
  longer form.
- Rates, quantity offers, tax, delivery, stock and private label text removed from
  the pages, the Hindi, the code and the docs. Search engines no longer get business
  or product data, and the sample styles are kept out of search results.
- **New share picture and poster**, drawn with the site's own fonts and clothes.
- The check reports a phone link, a chat with a fixed number, an email link or a
  price as a problem, so the project stays what it is.
- **Fixed:** your own photos are now really loaded in their small size on cards.

---

## Before that

Versions 0.1 to 0.17 built the pages, first as a website for the shop. The full
notes are in the git history. The parts that are still here:

- **v0.17** A page for every style, `?lang=hi` addresses, photos made small and
  upright by the build, winter and summer wear, share buttons, a QR poster
- **v0.16** Sources in `src/`, the finished website in `public/`, one build command
- **v0.15** The clothes rail, My list, Hindi, the PDF catalogue, search on every page,
  offline pages, the privacy page
- **v0.14** Dark theme, the button you hold, hearts, the gliding pill, tilting cards
- **v0.13** Forms that check names and numbers, a page state that lives in the address
- **v0.12** Settings for Vercel, a "Page not found" page
- **v0.11** The size picker with a colour and a quantity per size
- **v0.1 to v0.10** The first pages, the shared list of styles and the size guide
