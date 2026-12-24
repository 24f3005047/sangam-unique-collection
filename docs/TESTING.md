# Testing

Run this after every change, before committing:

```bash
python tools/build.py
```

It builds the site, then finds broken links, missing files and repeated ids. It
also makes sure the project stays personal: no phone number, no chat with a fixed
number and no prices. It cannot see layout or clicks, so also run
`python tools/serve.py` and check by hand, at phone width and on a computer:

- [ ] Menu opens and closes
- [ ] Light and dark, English and Hindi: pages read well, and the choice stays on the next page
- [ ] Any page with `?lang=hi` opens in Hindi
- [ ] Heart a style, then find it under Saved
- [ ] Browse: search, filter, go to page 2, open a style, press Back. The same list returns
- [ ] Search finds `hodie`, `t shirt`, `black cargo`, `हुडी`, and denim for `jeans`
- [ ] Home: the winter and summer cards open Browse with that title
- [ ] A style: choose a colour and sizes, press "See it as a message", read the message
- [ ] A style: "Only know the total?" splits 90 into 10, 20, 30, 20, 10
- [ ] A style: photos swipe, open full screen, and Escape closes them
- [ ] My list: add two styles, change one, remove one, undo, see the message
- [ ] The list sheet link from that message opens with the same numbers
- [ ] The message can be copied, and sharing it opens WhatsApp without a number filled in
- [ ] Forms refuse an empty city, the name `0` and the number `0000000000`
- [ ] Forms accept real details and write the message correctly
- [ ] Form button: holding works once, sliding off cancels, a quick tap asks for a second tap
- [ ] Size guide: the size finder recommends a size
- [ ] Catalogue: "Save as PDF or print" shows every photo, and the file is only a few MB
- [ ] No page scrolls sideways at 320 px, in both languages
- [ ] Browse on a phone: filters, search and sorting sit in one row, the count and the two buttons below
- [ ] A wrong address shows the "Page not found" page
- [ ] The browser's console shows no errors
- [ ] Poster: the QR code opens the website when scanned with a phone
