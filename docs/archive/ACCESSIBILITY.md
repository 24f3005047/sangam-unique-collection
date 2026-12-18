# Accessibility

> **Background note from an earlier version.** Parts of this describe a cart, prices,
> reviews or business details the site no longer has. For the site as it is now, see
> the [README](../../README.md), [PAGES.md](../PAGES.md) and [BEFORE-GOING-LIVE.md](../BEFORE-GOING-LIVE.md).

Current state, measured — not estimated — plus what to fix and how.

**Target: WCAG 2.1 Level AA.**

---

## Audit results

Re-measured at v0.10 by querying the live DOM on all six pages.

### Passing

| Check | Result |
|---|---|
| Buttons with no accessible name | **0** across all six pages |
| Form fields not linked to a label | **0** — every control has a `for`/`id` pair or an `aria-label` |
| `<main>` landmark | present on all six |
| Skip link | present on all six, first element in the body |
| Visible focus styles | `:focus-visible` rules on all six |
| Images without `width`/`height` | **0**, except the lightbox image (a modal — it cannot shift layout) |
| Images without `alt` | **0** |
| `prefers-reduced-motion` | honoured on all six, including the floating contact buttons |
| `<h1>` per page | exactly one each |
| `lang="en"` | on every page |
| Horizontal scroll at 375px | none |
| Grouped controls | colour swatches and category pickers use `role="group"` with `aria-labelledby`, and swatches report `aria-pressed` |

### Still worth doing

- **Contrast** — the 10.5px uppercase field labels at `--ink-3` on white are
  close to the AA floor. Measure them properly and darken if needed.
- **Table semantics** — the size charts and slab tables would read better with
  a `<caption>` each.
- **Touch targets** — most meet 44px; the colour swatches do not. They are
  keyboard-reachable and named, but are small on a phone.

---

## Fix 1 — Icon buttons (69 instances)

Every icon-only button needs a name. They currently contain only an SVG.

```html
<!-- now -->
<button class="icon-btn" title="Search">
  <svg …></svg>
</button>

<!-- fixed -->
<button class="icon-btn" aria-label="Search products">
  <svg … aria-hidden="true" focusable="false"></svg>
</button>
```

`title` is not a reliable accessible name and doesn't show on touch. Use
`aria-label`, and hide the SVG from the tree since the label already names it.

Affected: search, wishlist, cart, burger, close buttons on drawers and modals,
wishlist hearts on every product card, quantity steppers, lightbox arrows, and
the filter-group toggles.

For the quantity steppers, name them by intent:

```html
<button aria-label="Decrease quantity">−</button>
<button aria-label="Increase quantity">+</button>
```

---

## Fix 2 — Form labels (49 instances)

The labels look right visually but aren't programmatically connected.

```html
<!-- now -->
<div class="field">
  <label>WhatsApp number</label>
  <input required type="tel" placeholder="+91 98765 43210">
</div>

<!-- fixed -->
<div class="field">
  <label for="enq-phone">WhatsApp number</label>
  <input id="enq-phone" required type="tel"
         autocomplete="tel"
         aria-describedby="enq-phone-err">
  <div class="err" id="enq-phone-err" role="alert">
    Enter a valid 10-digit Indian mobile number.
  </div>
</div>
```

Three things there matter beyond the `for`/`id` pair:

- **`aria-describedby`** links the error to the field, so it's read when focus
  lands rather than being invisible to a screen reader.
- **`role="alert"`** makes a newly shown error announce itself.
- **`autocomplete`** lets browsers autofill — a usability win for everyone, and
  a WCAG 2.1 requirement (1.3.5).

Autocomplete is now set on all three forms: `name`, `organization`, `tel`,
`email` and `address-level2` (city), plus `postal-code` on the product page's
delivery check.

---

## Fix 3 — Focus styles

There are none. A keyboard user cannot see where they are. This is a Level AA
failure (2.4.7) and the single most disabling issue on the list.

```css
:focus-visible{
  outline: 3px solid var(--violet);
  outline-offset: 2px;
  border-radius: 4px;
}
/* never do this without a replacement */
:focus:not(:focus-visible){ outline: none; }
```

`:focus-visible` shows the ring for keyboard users and not for mouse clicks, so
it costs nothing visually. Check contrast of the ring against both white and the
sand surfaces.

---

## Fix 4 — Landmarks and skip link

Add to the top of every `<body>`:

```html
<a class="skip" href="#main">Skip to content</a>
```

```css
.skip{
  position:absolute; left:-9999px;
  background:var(--ink); color:#fff;
  padding:12px 20px; border-radius:0 0 12px 0; z-index:200;
}
.skip:focus{ left:0; top:0; }
```

Then wrap the main content in `<main id="main">` on `index`, `product`,
`wholesale` and `about`, which currently lack it.

---

## Fix 5 — Reduced motion

```css
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{
    animation-duration:.01ms !important;
    animation-iteration-count:1 !important;
    transition-duration:.01ms !important;
    scroll-behavior:auto !important;
  }
}
```

Also remove `scroll-behavior:smooth` from `html` under that query — smooth
scrolling triggers nausea for people with vestibular disorders.

---

## Fix 6 — Dynamic content announcements

Several things change without telling a screen reader:

**The toast** — announce it:
```html
<div class="toast" id="toast" role="status" aria-live="polite"></div>
```

**Filter results** — after filtering, the count changes silently:
```html
<span class="tb-count" id="count" role="status" aria-live="polite"></span>
```

**Cart drawer** — should be a dialog, trap focus while open, return focus to the
cart button on close, and close on Escape (Escape already works):
```html
<aside class="drawer" role="dialog" aria-modal="true" aria-label="Your bag">
```

**Accordions and tabs** — the category tabs, factory tabs and FAQ accordions
should use proper ARIA:
```html
<button aria-expanded="false" aria-controls="panel-1">Product details</button>
<div id="panel-1" role="region">…</div>
```

**Sold-out sizes** — currently `disabled`, which removes them from the tab order
entirely. Better to keep them focusable and use `aria-disabled="true"` so a
screen reader user learns the size exists but is unavailable.

---

## Fix 7 — Colour contrast

Needs measuring, but two are likely failures against the 4.5:1 minimum:

- `--ink-3` (#7a7a82) on white ≈ 4.6:1 — passes for normal text, but it's used at
  10.5px for uppercase labels where it's genuinely hard to read
- `--ink-3` on `--sand` (#f7f5f1) — lower, probably below 4.5:1

Darkening `--ink-3` to around `#6b6b73` fixes both with no visual cost.

The `.mrp` struck-through price and the `.hint` text under form fields should
also be checked.

---

## Fix 8 — Tables

Add scope so screen readers can associate cells with headers:

```html
<th scope="col">Chest</th>
<th scope="row">Varsity Bomber Jacket</th>
```

And give each table a caption or `aria-label` — the rate card and size charts are
data-dense and currently unlabelled.

---

## Priority

1. **Focus styles** — one CSS block, fixes the worst failure
2. **Form labels + autocomplete** — biggest count, and improves conversion
3. **`aria-label` on icon buttons** — mechanical, 69 edits
4. **Skip link + `<main>`** — quick
5. **Reduced motion** — one media query
6. **Live regions** — toast, counts, drawer
7. **Contrast adjustment**
8. **Table semantics and ARIA on tabs/accordions**

Items 1, 4 and 5 are roughly an hour's work and remove three of the seven
failures. Do those first.

---

## How to verify

```bash
npx @axe-core/cli file:///path/to/index.html
```

Or run Lighthouse in Chrome DevTools (Accessibility category). Then do the two
tests no tool can do for you:

- **Unplug the mouse.** Tab through every page. Can you reach and operate
  everything? Can you always see where you are?
- **Turn on a screen reader** (VoiceOver on Mac: ⌘F5, NVDA free on Windows).
  Navigate the shop page and try to add something to the bag.
