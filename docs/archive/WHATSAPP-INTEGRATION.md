# WhatsApp integration

> **Background note from an earlier version.** Parts of this describe a cart, prices,
> reviews or business details the site no longer has. For the site as it is now, see
> the [README](../../README.md), [PAGES.md](../PAGES.md) and [BEFORE-GOING-LIVE.md](../BEFORE-GOING-LIVE.md).

> **Status: built.** As of v0.9 all of this is live. Every page carries
> `WA_NUMBER`, `waSend()` and `waEnquire()`; the floating buttons are on all six
> pages; the card, hero and product-page Enquire buttons all compose a message;
> and both forms build a full enquiry and open the chat. What is left from this
> document is the *measurement* side — click tracking, WhatsApp Business setup,
> and the away message. Treat the code below as the reference for what shipped.

WhatsApp is the order channel for this business, so this is where the site stops
being a brochure and starts being useful. None of it needs a backend.

---

## How it works

WhatsApp accepts a link that opens a chat with a message pre-filled. The customer
still has to press send — which is good, because it means they can edit it and
you get a real conversation rather than a form dump.

```
https://wa.me/919876543210?text=URL%20ENCODED%20MESSAGE
```

- The number is **country code + number, digits only** — no `+`, no spaces,
  no dashes. India is `91`.
- The text must be `encodeURIComponent`-encoded.
- On mobile it opens the app; on desktop it opens WhatsApp Web.

Practical limit: keep messages under ~1,500 characters. Long ones get truncated
by some clients.

---

## The helper

Add this once to `_shared/` and inject it like the catalogue:

```js
const WA_NUMBER = '919876543210';   // ← your real number, digits only

function waLink(message){
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

function openWhatsApp(message){
  window.open(waLink(message), '_blank', 'noopener');
}
```

---

## 1. Wholesale enquiry — the important one

The wholesale form already collects everything needed. Replace the demo
`sendEnq()` so it composes a message instead of showing a fake success.

```js
function sendEnq(e){
  e.preventDefault();
  const v = id => (document.getElementById(id)?.value || '').trim();
  const cats = [...picked].map(c => c === 'mixed' ? 'Mixed lot' : CATNAME(c));

  const msg =
`*Wholesale enquiry — Sangam*

Name: ${v('enq-name')}
Business: ${v('enq-business') || '—'}
City: ${v('enq-city')}
GSTIN: ${v('enq-gst') || '—'}
Buyer type: ${v('enq-type')}

Interested in: ${cats.join(', ') || 'not specified'}
Quantity: ${v('qtyPick')}
Customisation: ${v('enq-custom')}

${v('enqMsg') || ''}`.trim();

  openWhatsApp(msg);
  return false;
}
```

The `*asterisks*` render as bold in WhatsApp — worth using for the header line so
enquiries are scannable in a busy inbox.

---

## 2. The order calculator → a quotation request

This is the highest-value integration on the site. A buyer who has built a
180-piece order in the calculator is a warm lead; make it one tap to send it.

```js
function sendCalcToWhatsApp(){
  if(!order.length){ toast('Add some styles first'); return; }

  const pcs = order.reduce((s,l) => s + l.qty, 0);
  const slab = slabFor(pcs);
  const t = calcTotals();

  const lines = order.map(l => {
    const p = bySlug(l.slug);
    return `• ${p.n} — ${l.qty} pcs @ ${inr(rateAt(p, slab.id))}`;
  }).join('\n');

  const msg =
`*Quotation request — Sangam*

${lines}

Total: ${pcs} pieces (${slab.label})
Estimated: ${inr(t.total)} incl. GST

Please confirm rates, freight and lead time.`;

  openWhatsApp(msg);
}
```

Put it on the calculator's "Send this as an enquiry" button.

---

## 3. Retail cart → order via WhatsApp

Replace the checkout for retail orders, or offer it alongside.

```js
function cartToWhatsApp(){
  const t = totals();
  const lines = bag.map(l => {
    const p = bySlug(l.slug);
    return `• ${p.n} — ${l.color}, ${l.size} × ${l.qty} = ${inr(unitPrice(p) * l.qty)}`;
  }).join('\n');

  const msg =
`*Order — Sangam*

${lines}

Subtotal: ${inr(t.items)}${t.disc ? `\nCoupon ${coupon}: −${inr(t.disc)}` : ''}
Shipping: ${t.ship ? inr(t.ship) : 'Free'}
*Total: ${inr(t.total)}*

Please confirm availability and share payment details.`;

  openWhatsApp(msg);
}
```

Change the cart's checkout button to **"Order on WhatsApp"** and this becomes the
whole retail flow — no gateway, no compliance paperwork, no fees.

---

## 4. Product page — "Ask about this"

One line, high value. Buyers constantly want to ask about a specific style.

```js
function askAboutProduct(){
  const p = PRODUCT;
  openWhatsApp(
`Hi, I'd like to know more about *${p.name}* (${p.code}).

Retail: ${inr(p.retail)}
Wholesale: ${inr(p.wholesale)}/pc, MOQ ${p.moq}
${location.href}`);
}
```

Including the page URL matters — it lets you open exactly what they're looking at.

---

## 5. A floating WhatsApp button

On every page. This is standard on Indian B2B sites because it works.

```html
<a class="wa-float" id="waFloat" target="_blank" rel="noopener"
   aria-label="Chat with us on WhatsApp">
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M21 11.5a8.4 8.4 0 01-12.4 7.4L3 21l2.2-5.4A8.4 8.4 0 1121 11.5z"/>
  </svg>
</a>
```

```css
.wa-float{
  position:fixed; right:20px; bottom:20px; z-index:80;
  width:56px; height:56px; border-radius:50%;
  background:#25D366; display:grid; place-items:center;
  box-shadow:0 10px 26px -8px rgba(0,0,0,.45);
  transition:transform .2s;
}
.wa-float:hover{ transform:scale(1.07); }
.wa-float svg{ width:27px; height:27px; stroke:#fff; fill:none; stroke-width:1.8; }
@media (max-width:560px){ .wa-float{ right:14px; bottom:14px; } }
```

```js
document.getElementById('waFloat').href = waLink(
  `Hi, I found you on your website and I'd like to know about wholesale rates.`
);
```

Give it a page-aware message — on the wholesale page mention the rate card, on a
product page mention that product. Small touch, noticeably better replies.

---

## 6. Contact form

Route by department, the way the form already implies:

```js
const DEPT_NUMBERS = {
  'Retail order':   '919876543210',
  'Wholesale':      '919876543211',
  'Private label':  '919876543211',
  'Complaint':      '919876543212',
  'Something else': '919876543210'
};
```

If you only have one number, keep one — but put the department in the message
subject line so you can triage.

---

## Email as a fallback

Some desktop buyers prefer email. Netlify Forms handles this with no backend:

```html
<form name="wholesale" method="POST" data-netlify="true">
  <input type="hidden" name="form-name" value="wholesale">
  …
</form>
```

Netlify emails you each submission, free up to 100/month. Offer both — a
WhatsApp button and a Send email button — and let the buyer pick.

---

## Things to get right

**Test the number.** One wrong digit and every enquiry silently vanishes. Send
yourself a test from a phone that isn't yours.

**Use WhatsApp Business**, not personal. You get a business profile, catalogue,
away messages, quick replies and labels for organising buyers. Free.

**Set an away message** for outside 10am–7pm. A buyer who messages at 11pm and
hears nothing until morning assumes you're gone.

**Don't pre-fill so much that it's rude.** A message that's 40 lines long feels
like spam when it lands in your inbox — and the buyer sees it before sending.
Keep it to what you need to quote.

**Track it.** Add a click event so you know how many enquiries the site actually
generates:

```js
function openWhatsApp(message, source){
  if(window.plausible) plausible('WhatsApp click', {props:{source}});
  window.open(waLink(message), '_blank', 'noopener');
}
```

That number — WhatsApp clicks per week — is the real measure of whether this site
is doing its job.

---

## Checklist

- [ ] `WA_NUMBER` set to the real business number and tested
- [ ] WhatsApp Business installed with a profile filled in
- [ ] Floating button on all pages, with page-aware messages
- [ ] Wholesale enquiry form composes a message
- [ ] Order calculator sends the built order
- [ ] Cart offers "Order on WhatsApp"
- [ ] Product pages have "Ask about this"
- [ ] Contact form routes by department
- [ ] Away message and business hours configured
- [ ] Click tracking so you can measure it

---

## What actually shipped (v0.9)

The helper on every page:

```js
const WA_NUMBER = '919876543210';
function waSend(msg){
  window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
}
function waEnquire(what){
  waSend(what
    ? `Hello Sangam Unique Collection, I would like to enquire about: ${what}. Please share details and rates.`
    : 'Hello Sangam Unique Collection, I saw your website and would like to know more about your range.');
}
```

Where it is wired in:

| Control | Message it sends |
|---|---|
| Floating WhatsApp button (all pages) | General enquiry |
| Product card Enquire (home, shop) | The style name |
| Home hero Enquire | Style + chosen colour + chosen size |
| Product page Enquire | Style + colour + size + the quantity in the stepper |
| Wholesale enquiry form | Name, business, number, city, GSTIN, buyer type, categories, quantity band, customisation, message |
| Contact form (about) | Department as subject, then name, phone, email, city, message |

**Verified** by stubbing `window.open` in Playwright and reading back the URL on
each of those paths — see [TESTING.md](../TESTING.md).

**Known limitation:** the number lives in three forms on each of six pages (the
`tel:` href, the `wa.me` href and `WA_NUMBER`). Changing it is a find-and-replace
until the extraction described in [ROADMAP.md](ROADMAP.md) Phase 2 is done.
