# Features to build

The site has one job: a customer looks at the clothes, picks colour, sizes and
quantity, and asks the rate on WhatsApp. Everything here is judged by whether it
helps that. All of it works on static hosting unless marked **needs a server**.

## Already built

- Home, shop, product, wholesale, catalogue, order sheet, about, size guide, privacy and "not found" pages
- 38 sample styles in 9 categories, with search, filters, sort and pages
- Enquiry picker: several colours, quantity per size, WhatsApp message with product link
- **My list**: many styles in one WhatsApp message, with an order sheet page
- Size split helper, repeat last enquiry, recently viewed styles, saved styles
- Catalogue that saves as a PDF
- **English and Hindi**, light and dark theme
- Search that forgives spelling and knows common and Hindi names
- Three checked enquiry forms, and delivery questions by pincode
- Size charts in inches and cm, and a fit finder
- Works as an app on the phone, and opened pages work without internet
- Photo previews for shared links, share buttons, search engine basics

## 1. Needed before customers see it

| Feature | Why | Needs from the owner |
|---|---|---|
| Real product photos, at least one per colour | Customers decide by photo | Photos |
| Real styles, fabrics, colours and minimums | The catalogue is a sample | Product list |
| Live web address | WhatsApp photo previews need it | Vercel address or a domain |
| Return, exchange and delivery terms | The first question before paying a new seller | Decisions |
| A read through the Hindi | It should sound like the shop | 15 minutes |

## 2. Can be built now, nothing needed from the owner

Found by going through the site as a customer on 21 December 2026.

| Feature | What it does |
|---|---|
| **Photos made small by the build** | The owner drops photos from the phone into `src/static/photos/`; the build shrinks them. Without it, 4 MB phone photos make the site slow |
| **"Send me real photos" button** on each product | One tap asks on WhatsApp for photos of the actual piece. The footer says to ask, but there is no button |
| **A page per product that Google can read** | Product pages are filled in by script, so Google may list them poorly and WhatsApp shows a general preview. The build can write a full page for each product |
| **"Tell me when it's back"** for sold-out styles | One tap sends that request on WhatsApp. Today a sold-out size only says "Out of stock, ask us" |
| **Winter and summer quick links** | Hoodies, sweatshirts and jackets together, or tees and shorts together |
| **Share buttons** on the catalogue and on a filtered shop list | Shopkeepers forward a selection to partners in one tap |
| **Printable QR code poster** for the shop counter | Walk-in customers scan it and see the whole range |
| **Hindi pages for Google** | Hindi is switched on by script, so Google sees only English. The build can write Hindi copies |
| **Search finds denim for "jeans"** | "jeans" now shows only cargos, although two denim styles exist |

## 3. Ready to build once the owner sends the details

| Feature | Needs |
|---|---|
| Map of the shop, full address with landmark, opening hours | Address and hours |
| GST number on the wholesale page and footer | GSTIN. Shop buyers check it before ordering |
| Payment methods (UPI, bank transfer, cash) | What is accepted |
| Instagram, Facebook or YouTube links | The pages, if they exist |
| "Get new arrivals on WhatsApp" button | A WhatsApp Channel or broadcast list |
| Men, women, kids or unisex on each style, and a filter for it | Who each style is for |
| Fabric make-up, such as 100% cotton | Per style |
| New arrivals section | Which styles are new |
| Short videos and fabric close-ups | Videos |
| Photos of the shop, owner and stock on the About page | Photos |
| Photos of past private label work on the wholesale page | Photos, with the buyer's permission |
| Real Google reviews on the home page | Reviews, once there are some |

## 4. Free, set up outside the website

1. **Google Business Profile**: puts the shop on Google Maps and makes the
   Directions button find it. Reviews come from here.
2. **Google Search Console**: submit `sitemap.xml` so Google finds every style.
3. **Visitor counts**: Vercel has a free basic counter. When it is switched on,
   the privacy page must say so.
4. **WhatsApp Business** quick replies and catalogue.

## 5. Later, if the business needs it

| Feature | When |
|---|---|
| Products managed from a Google Sheet | Stock or styles change every week |
| Admin page to add products and photos. **Needs a server** | Someone other than the developer adds products |
| Saved enquiries list for the owner. **Needs a server** | Enquiries get lost in chat |
| Online payment and order tracking. **Needs a server** | Retail orders become regular |

## Not worth building

- **Prices on the site.** Rates depend on the quantity.
- **Login or sign-up.** It stops people before they ask the rate.
- **Chatbot.** Customers want the owner on WhatsApp.
- **Pop-ups, countdowns, "5 people are viewing this".** They make a shop look fake.
