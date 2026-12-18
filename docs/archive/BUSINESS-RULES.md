# Business rules

> **Background note from an earlier version.** Parts of this describe a cart, prices,
> reviews or business details the site no longer has. For the site as it is now, see
> the [README](../../README.md), [PAGES.md](../PAGES.md) and [BEFORE-GOING-LIVE.md](../BEFORE-GOING-LIVE.md).

> **Status: historical.** As of v0.9 the site shows no prices and has no cart or
> checkout, so none of the pricing, coupon, GST or shipping logic below is live in
> any page. It is kept because the maths is correct and hand-verified, and because
> it is the reference for what to quote a buyer — and for rebuilding retail
> e-commerce if that is ever wanted. What *is* live: the MOQ per style, the four
> quantity slab bands, and the trade terms.

Every formula the site calculates with. These drive real numbers shown to
customers, so **verify them against your actual pricing and your accountant**
before launch. The arithmetic is correct; whether the inputs match your business
is your call.

---

## Retail vs wholesale

The whole site runs in one of two modes, toggled from the header.

| | Retail | Wholesale |
|---|---|---|
| Price shown | `product.retail` | `product.wholesale`, minus the slab discount |
| Tax | **Included** in the price | **Added** as GST on top |
| Minimum | 1 piece | `product.moq`, currently 20 or 24 |
| Quantity steps | 1 | 10 (cart) / MOQ (product page) |
| Shipping | Free over ₹999, else ₹79 | Freight at cost, quoted separately |
| Checkout | Card / UPI / netbanking / COD | NEFT / UPI / cheque, 40% advance |
| Comparison price | MRP struck through | MOQ badge |

Switching modes clears the cart, because a bag of single pieces doesn't
meaningfully convert into lots.

---

## Quantity slabs

Wholesale discounts apply to the **total pieces on the order**, not per style.
That is deliberate and it's stated on the site — it lets a buyer mix designs to
reach the next slab, which increases order value.

```js
const SLABS = [
  { min: 20,  off: 0.00, name: 'Starter lot',   label: '20–49 pcs'   },
  { min: 50,  off: 0.08, name: 'Shop lot',      label: '50–149 pcs'  },
  { min: 150, off: 0.15, name: 'Bulk lot',      label: '150–499 pcs' },
  { min: 500, off: 0.22, name: 'Private label', label: '500+ pcs'    }
];
```

Per-piece rate at a given slab:

```js
rate = Math.round(product.wholesale * (1 - slab.off))
```

**Worked example** — Varsity Bomber Jacket, base wholesale ₹1,290:

| Slab | Calculation | Rate |
|---|---|---|
| 20–49 | 1290 × 1.00 | ₹1,290 |
| 50–149 | 1290 × 0.92 = 1186.8 | ₹1,187 |
| 150–499 | 1290 × 0.85 = 1096.5 | ₹1,097 |
| 500+ | 1290 × 0.78 = 1006.2 | ₹1,006 |

Rounding is to the nearest rupee, applied per piece before multiplying by
quantity. That's the conventional way to quote a rate card, and it means the line
total is always exactly `rate × qty` with no paise drift.

---

## GST

```js
const gstRate = p => p.wholesale <= 1000 ? 0.05 : 0.12;
```

This follows the Indian rate structure for apparel: **5% at or below ₹1,000 per
piece, 12% above.** The threshold is tested against the *base wholesale rate*,
not the discounted rate — so a slab discount never moves a product into a lower
tax bracket, which matches how it actually works.

- **Retail prices already include tax.** No GST line appears in a retail cart.
- **Wholesale rates are ex-GST.** GST is added at checkout.

When a coupon discount applies to a wholesale order, GST is calculated on the
*discounted* amount, proportionally:

```js
ratio = afterDiscount / itemsTotal;
gst = Σ (rate × qty × ratio × gstRate(product))
```

> ⚠️ GST rates and thresholds change. Confirm the current structure with your CA
> before invoicing from these numbers.

---

## Coupons

```js
SANGAM10  10% off       retail only,     minimum subtotal ₹999
FIRST50   ₹50 flat off  retail only,     no minimum
BULK15    15% off       wholesale only,  minimum 150 pieces
```

Rules that are enforced, not decorative:

- A wholesale code entered in retail mode is rejected with an explanation, and
  vice versa.
- If the subtotal is below the minimum, the message says exactly how much short
  you are.
- **A coupon is revalidated after every cart edit.** Remove items until you drop
  below the minimum and the coupon is removed automatically with a message —
  it never silently keeps applying.

Percentage discounts round to the nearest rupee. A flat discount is capped at the
subtotal so a total can never go negative.

---

## Shipping (retail only)

```js
FREE_SHIP = 999    // free standard delivery at or above this subtotal
SHIP_FLAT = 79     // standard, below the threshold
SHIP_FAST = 149    // express, always charged
```

The threshold is tested **after** the coupon discount. A ₹1,020 order with a 10%
coupon comes to ₹918 and therefore pays shipping. That's the honest reading of
"free shipping over ₹999" and it's what the progress bar shows.

Express is always ₹149 regardless of order value.

Wholesale has no shipping calculation — freight is quoted separately and shown as
"At cost".

---

## Cash on delivery

```js
COD_LIMIT = 5000
```

- Unavailable above ₹5,000. The option is disabled and states the order value.
- Unavailable on wholesale orders entirely.
- When COD is disabled and was selected, the page falls back to the first
  available method rather than leaving an invalid selection.

---

## Wholesale payment terms

Shown on the wholesale page and applied at checkout:

- **40% advance** to book the production slot, balance before dispatch
- The checkout confirmation shows the advance and the balance separately
- Sampling ₹500/piece, adjusted against the bulk order
- Rate validity 30 days from quotation
- Defect claims within 72 hours of delivery

Advance is `Math.round(total * 0.4)`, balance is `total − advance` — so the two
always add back to the exact total with no rounding gap.

---

## Stock rules

Retail:
- Quantity is capped at the stock for the selected size
- Sizes with zero stock are disabled in every picker
- 8 or fewer remaining shows a "Only N left" warning
- Products with no stock in any size show a "Sold out" overlay and a disabled
  Add button
- Changing to a size with less stock reduces the quantity automatically

Wholesale:
- Stock is not enforced — bulk is made to order
- Lead time is 18–25 days after the advance clears
- Quantity floors at the MOQ; typing less snaps back with a message
- Ceiling of 5,000 pieces, above which it asks you to talk to a person

---

## Sizing

Finished-garment measurements, laid flat — not body measurements. Three blocks:

| Block | Ease over body | Used by |
|---|---|---|
| Regular | ~2" | T-shirts, shirts, jackets, all bottoms |
| Relaxed | ~4" | Hoodies, sweatshirts, windcheaters |
| Oversized | ~7" | Baggy tees, oversized hoodies |

The fit finder adds the **block's** ease to your body measurement to find the
natural size, then shifts by whole sizes for preference:

```js
BLOCK_EASE = { regular: 2, relaxed: 4, oversized: 7 };
PREF_SHIFT = { snug: -1, regular: 0, relaxed: +1, oversized: +2 };
```

A 40" chest on a t-shirt: 40 + 2 = 42 → size L. Snug → M. Relaxed → XL.

> This two-step model matters. An earlier version added ease on top of blocks
> that already included ease, and recommended XL for a 40" chest — two sizes too
> big. If you change the blocks, re-check the finder.

Bottoms take the waist measurement directly with no ease and no preference shift.

Production tolerance: ±0.5" on chest, waist and length; ±0.25" on shoulder and
sleeve. Cotton shrinks 2–3% on the first wash, and the patterns already allow for
it — the table shows post-wash measurements.

---

## Where each rule lives

| Rule | File |
|---|---|
| Slabs, rate card | `wholesale.html`, `cart.html`, `checkout.html` |
| GST | `wholesale.html`, `cart.html`, `checkout.html` |
| Coupons | `cart.html`, `checkout.html` |
| Shipping, COD | `cart.html`, `checkout.html` |
| Stock | `_shared/catalog.js`, enforced in `product.html`, `shop.html`, `cart.html` |
| Size blocks, fit finder | `size-guide.html` |

**These constants are duplicated.** Changing a slab percentage or a coupon means
editing all three files. Consolidating them into `_shared/` is part of the
foundation refactor in [ROADMAP.md](ROADMAP.md).

---

## Verified figures

Every number below was checked against a hand calculation, not trusted from the code.

**Retail bag** — jacket ×1, baggy tee ×2, jogger ×1:
subtotal ₹3,446 · MRP ₹6,596 · saving ₹3,150 · free shipping · total ₹3,446
With SANGAM10: −₹345 → ₹3,101. With express instead: ₹3,250.

**Wholesale order** — same three styles at MOQ, 60 pieces total, 8% slab:
rates ₹1,187 + ₹313 + ₹377 · subtotal ₹37,540 · GST ₹3,539 · **total ₹41,079**
40% advance ₹16,432 · balance ₹24,647

**Calculator sample** — 3 styles × 60 = 180 pieces, 15% slab:
base ₹1,02,900 · discount ₹15,420 · subtotal ₹87,480 · GST ₹4,374 ·
**total ₹91,854**
