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
| Full shop address, map pin and opening hours | People check these before trusting a shop | Details |
| Return, exchange and delivery terms page | The first question before paying a new seller | Decisions |
| A read through the Hindi | It should sound like the shop | 15 minutes |

## 2. Build next, most useful first

1. **Real photos of shop, owner and stock** on the About page.
2. **Google Business Profile** with a link to the site, then real Google reviews
   on the home page once there are some.
3. **Fabric close-ups and short videos** on product pages.
4. **New arrivals** section, using real "New" labels.
5. **Visitor counts**: which styles are viewed and how often WhatsApp is
   pressed. Vercel has this; it is switched on in its dashboard, and the privacy
   page must then mention it.

## 3. Later, if the business needs it

| Feature | When |
|---|---|
| Products managed from a Google Sheet | Stock or styles change every week |
| A separate page per product with its own search listing | Google becomes a main source of customers |
| WhatsApp Business catalogue and quick replies | More than a few enquiries a day |
| Admin page to add products and photos. **Needs a server** | Someone other than the developer adds products |
| Saved enquiries list for the owner. **Needs a server** | Enquiries get lost in chat |
| Online payment and order tracking. **Needs a server** | Retail orders become regular |

## Not worth building

- **Prices on the site.** Rates depend on the quantity.
- **Login or sign-up.** It stops people before they ask the rate.
- **Chatbot.** Customers want the owner on WhatsApp.
- **Pop-ups, countdowns, "5 people are viewing this".** They make a shop look fake.
