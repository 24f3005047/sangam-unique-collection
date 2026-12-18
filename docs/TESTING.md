# Testing

Run this after every change, before committing:

```bash
./build.sh
python check.py
```

`check.py` finds broken links, missing files, repeated ids and files that were
not rebuilt. It cannot see layout or clicks, so also check by hand, at phone
width and on a computer:

- [ ] Menu opens and closes
- [ ] Light and dark, English and Hindi: pages read well, and the choice stays on the next page
- [ ] Heart a style, then find it under Saved in the shop
- [ ] Shop: search, filter, go to page 2, open a product, press Back. The same list returns
- [ ] Search finds `hodie`, `t shirt`, `black cargo` and `हुडी`
- [ ] Product: choose a colour and sizes, ask the rate, read the WhatsApp message
- [ ] Product: "Only know the total?" splits 90 into 10, 20, 30, 20, 10
- [ ] Product: photos swipe, open full screen, and Escape closes them
- [ ] My list: add two styles, change one, remove one, undo, ask all rates
- [ ] The order sheet link from that message opens with the same numbers
- [ ] Forms refuse an empty city, the name `0` and the number `0000000000`
- [ ] Forms accept real details and write the message correctly
- [ ] Form button: holding sends once, sliding off cancels, a quick tap asks for a second tap
- [ ] Size guide: the fit finder recommends a size
- [ ] Catalogue: "Save as PDF or print" shows every photo, and the file is only a few MB
- [ ] No page scrolls sideways at 320 px, in both languages

Only once the site is online, on a real phone:

- [ ] The photo shows in the WhatsApp link preview
- [ ] "Add to home screen" shows the right name and icon
- [ ] In flight mode, a page opened earlier still opens
