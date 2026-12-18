# Testing

Run this after every change, before committing:

```bash
./build.sh
python check.py
```

`check.py` finds broken links, missing files, repeated ids and pages that were
not rebuilt. It cannot see layout or clicks, so also check by hand, at phone
width and on a computer:

- [ ] Menu opens and closes
- [ ] Theme switch: every page reads well in light and dark, and the choice stays on the next page
- [ ] Heart a style, then find it under Saved in the shop
- [ ] Shop: search, filter, go to page 2, open a product, press Back. The same list returns
- [ ] Shop: if `SOLD_OUT` lists a style, its photo still opens its page
- [ ] Product: choose a colour and sizes, ask the rate, read the WhatsApp message
- [ ] Product: size chart and photo viewer open, and Escape closes them
- [ ] Forms refuse an empty city, the name `0` and the number `0000000000`
- [ ] Forms accept real details and write the message correctly
- [ ] Form button: holding sends once, sliding off cancels, a quick tap asks for a second tap
- [ ] Size guide: the fit finder recommends a size
- [ ] No page scrolls sideways

The photo preview in WhatsApp can only be tested once the site is online.
