# Features to build

The site has one job: a customer looks at the clothes, picks colour, sizes and
quantity, and asks the rate on WhatsApp. Everything here is judged by whether it
helps that. All of it works on static hosting unless marked **needs a server**.

## Already built

- Home, shop, product, wholesale, about, size guide and "not found" pages
- 38 sample styles in 9 categories, with search, filters, sort and pages
- Enquiry picker: colour, quantity per size, WhatsApp message with product link
- Three checked enquiry forms, and delivery questions by pincode
- WhatsApp, call and directions buttons on every page
- Size charts and a fit finder
- Light and dark theme, and saved styles (hearts) kept on the customer's phone
- Photo previews for shared links, share buttons, search engine basics

## 1. Needed before customers see it

| Feature | Why | Needs from the owner |
|---|---|---|
| Real product photos, at least one per colour | Customers decide by photo | Photos |
| Real styles, fabrics, colours and minimums | The catalogue is a sample | Product list |
| Live web address | WhatsApp photo previews need it | Vercel address or a domain |
| Full shop address, map pin and opening hours | People check these before trusting a shop | Details |
| Return, exchange and delivery terms page | The first question before paying a new seller | Decisions |
| Privacy page | The forms ask for a name and number | Nothing |

## 2. Build next, most useful first

1. **Enquiry list.** Add several styles, then send one WhatsApp message for all
   of them. Today each style needs its own message, which is slow for a shop
   buying ten styles. The Saved list in the shop is the natural place for it.
2. **Real photos of shop, owner and stock** on the About page.
3. **Hindi version**, with a language switch.
4. **Google Business Profile** with a link to the site, then real Google reviews
   shown on the home page once there are some.
5. **Fabric close-ups and short videos** on product pages.
6. **New arrivals** section, using real "New" labels.
7. **Recently viewed styles**, kept on the customer's phone.
8. **Visitor counts**: which styles are viewed and how often WhatsApp is pressed.

## 3. Wholesale extras

1. **Catalogue PDF** made from the product list, to forward in WhatsApp groups.
2. **Size split helper**: enter total pieces, get a suggested S to XXL split.
3. **Repeat last enquiry** with one tap, kept on the customer's phone.
4. **Colour and size order sheet** for big lots, sent as one message.

## 4. Later, if the business needs it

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
