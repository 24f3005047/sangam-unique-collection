# Design system

> **Background note from an earlier version.** Parts of this describe a cart, prices,
> reviews or business details the site no longer has. For the site as it is now, see
> the [README](../../README.md), [PAGES.md](../PAGES.md) and [BEFORE-GOING-LIVE.md](../BEFORE-GOING-LIVE.md).

The visual language of the site — what it is now, and where it's going.

---

## The idea

A white card floating on a saturated gradient, with blunt black typography and
pill-shaped controls. It came from a reference mockup and has held up because
it does two things well: the gradient makes product photography pop, and the
floating card keeps the interface feeling light even when a page is dense with
tables and filters.

Three rules keep it coherent:

1. **The gradient never touches content.** It's a backdrop. Everything readable
   sits on white or a near-white surface.
2. **Black is for action.** Filled black = the primary thing to do on this
   screen. There is at most one per view.
3. **Corners are generous and consistent.** 34px on the shell, 26px on large
   panels, 18px on cards, 999px on anything clickable.

---

## Tokens

Every page declares the same custom properties. These are the source of truth.

```css
:root{
  /* ink — text and solid surfaces */
  --ink:      #0e0e10;   /* headings, primary buttons, active states */
  --ink-2:    #3d3d42;   /* body copy */
  --ink-3:    #65656d;   /* secondary, captions, placeholders */

  /* surfaces */
  --paper:    #ffffff;   /* cards, the shell */
  --sand:     #f7f5f1;   /* recessed sections, table headers, chips */
  --line:     #ebe8e3;   /* every border and divider */

  /* product panels */
  --blush:    #f9d7d2;   /* the hero product stage */
  --peach:    #fdeadf;   /* the best-selling card */
  --mint:     #e6efe6;   /* success states */

  /* accents */
  --accent:   #ff5a2b;   /* discounts, destructive actions, alerts */
  --violet:   #6d28d9;   /* wholesale, MOQ, eyebrow labels */
  --violet-soft:#f3ecff; /* violet's background wash */
  --green:    #1f6b3a;   /* confirmations, savings */
  --red:      #b1442a;   /* form errors */

  /* geometry */
  --radius-xl:34px;      /* the shell */
  --radius-lg:26px;      /* large panels, drawers, modals */
  --radius-md:18px;      /* cards, tables, form groups */
  --shadow:0 30px 70px -30px rgba(24,6,52,.45);
}
```

**Semantic meaning matters more than the hex.** Violet always means wholesale.
Accent always means "money off" or "careful". Green always means done. If you add
a colour, give it a job.

### The backdrop

```css
background:
  radial-gradient(120% 90% at 8% 4%,   #3a1170 0%, transparent 55%),
  radial-gradient(110% 90% at 96% 22%, #b3157a 0%, transparent 58%),
  radial-gradient(120% 110% at 78% 96%,#e02f3c 0%, transparent 55%),
  linear-gradient(150deg, #2a0b5e, #5b1490 42%, #8e1382 72%, #4a0d6b);
background-attachment: fixed;
```

Three radial pools over a linear base, fixed so it doesn't scroll. The same
gradient family — indigo → magenta → red — reappears in the promo banner on every
page, which is what ties the pages together.

---

## Type

```css
--font:   'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont,
          'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
--script: 'Sacramento', cursive;
```

Plus Jakarta Sans for everything; Sacramento only for the logo wordmark.

The distinctive move is **tight tracking on large type**. Display sizes get
`letter-spacing: -.035em` to `-.042em` and `line-height: .96–1.05`. That's what
makes headlines read as confident rather than generic. Small text goes the other
way — labels are `letter-spacing: .14em–.2em`, uppercase, 10.5px, in `--ink-3`.

| Role | Size | Weight | Tracking |
|---|---|---|---|
| Page title | `clamp(32px, 4vw, 52px)` | 800 | −.04em |
| Section heading | `clamp(26px, 3.2vw, 42px)` | 800 | −.038em |
| Card title | 14px | 700 | −.015em |
| Body | 12.5–13.5px | 400–600 | normal |
| Eyebrow / label | 10.5px | 700–800 | .14–.2em, uppercase |
| Price | 16.5px | 800 | −.02em |

Body text sits at 12.5–13.5px, which is smaller than a typical site. It works
because line-height is generous (1.6–1.8) and measure is capped (`max-width`
around 600px on paragraphs). If you scale type up, raise those too.

---

## Components

**Buttons.** `.btn` is filled black, `.btn.ghost` is white with a border. Both are
fully rounded, 15px/26px padding, and lift 2px on hover with a shadow. One filled
button per view.

**Cards.** White, 1px `--line` border, 18px radius. On hover: lift 5px, drop the
border, add a soft shadow. Product images scale to 1.06 inside `overflow:hidden`.

**Chips and pills.** Filters, categories, sizes, tabs — all the same shape.
Unselected: white, `--line` border. Selected: black fill, white text.

**The mode toggle.** A sand-filled track with a black pill sliding between Retail
and Wholesale. It appears in the same header position on every page, which is
what makes the dual-pricing idea legible.

**Tables.** Sand header row, uppercase micro-labels, right-aligned numerics,
left-aligned first column, 1px row dividers, subtle hover. Always wrapped in
`overflow-x: auto` so they scroll rather than break the page.

**Toast.** Black pill, bottom centre, slides up, auto-dismisses at 2.3s.
Used for every confirmation.

**Placeholder images.** Any `<img>` that fails gets `.ph` from its `onerror`,
painting a soft gradient instead of a broken icon.

---

## Layout

- Max width **1240px** (1180px on checkout, which is narrower on purpose)
- Page padding **34px** desktop, **18px** mobile
- Section padding **52–56px** vertical desktop, **38–40px** mobile
- Card grids: `repeat(auto-fill, minmax(215px, 1fr))` with 20px gaps

### Breakpoints

| Width | What changes |
|---|---|
| 1080px | Three-column layouts collapse to two; sidebars unstick |
| 980px | Cart and checkout summaries move below the content |
| 860px | Nav links hide, burger appears, padding drops to 18px |
| 520–560px | Icon buttons hide, grids go two-up, forms single-column |

Everything is verified to have **no horizontal overflow at 390px**.

---

## Motion

Restrained and consistent. Most transitions are `.2s`–`.28s`. Drawers and
overlays use `.35s cubic-bezier(.4, 0, .2, 1)`. Hover lifts are `translateY(-2px)`
on buttons, `-5px` on cards. Accordions animate `max-height`.

Nothing bounces, nothing spins, nothing autoplays.

> **Not yet done:** no `prefers-reduced-motion` support. That should be added —
> see [ACCESSIBILITY.md](ACCESSIBILITY.md).

---

# Where the design is going: "Dye House"

**Decided direction, not yet built.** The brief is to make the site more Indian in
character without turning it into pastiche.

## The concept

Rather than decorating with borrowed ornament, take the entire palette from
**traditional Indian textile dyes**. For a garment manufacturer that is
meaningful rather than decorative — these are the colours that come out of the
vats the fabric is dyed in.

| Dye | Replaces | Approx. |
|---|---|---|
| **Indigo** (नील) | The purple gradient base | `#1e3a5f` → `#0f1f3d` |
| **Madder red** | The magenta pool | `#9e2b25` |
| **Turmeric** | The orange accent | `#d99a1e` |
| **Terracotta** | Secondary accent | `#b4552d` |
| **Undyed cotton** | Off-white surfaces | `#f5f0e6` |
| **Lampblack** | Ink | unchanged, `#0e0e10` |

The gradient becomes indigo → madder rather than purple → magenta. Same drama,
same contrast behaviour, but it now references something real about the business.

## Typography

Move to **Anek Devanagari** or **Mukta** — modern Indian typefaces with genuine
Devanagari support. Even while the site stays English-only, this means Hindi or
Punjabi can be added later without a redesign, and any Indian text that does
appear sits properly instead of falling back to a mismatched system font.

Keep the tight display tracking. Keep Sacramento for the wordmark, or replace it
with a custom lettering treatment of "Sangam".

## Pattern

A subtle **block-print / ajrakh geometric motif** as section dividers and card
texture, drawn as inline SVG so it costs nothing to load. Used sparingly —
dividers, empty states, the promo banner — never behind body text.

## What does not change

The floating white card, the layout system, the pill controls, the rounded
corners, the type scale, the component set. The structure is working; only the
palette, typeface and texture change.

## How it gets built

1. A single preview page — palette, type scale, buttons, a sample product card,
   a sample table — for approval **before** anything else is touched.
2. Once approved, the token block is swapped and all eight pages update, because
   every colour is already a custom property.

That second point is why the token discipline mattered: a full rebrand is
essentially one block of CSS, repeated eight times today and once after the
foundation refactor.

---

## The contact buttons (v0.9)

Three round buttons, fixed bottom-right, stacked in a column. They are the
primary call to action on every page, so they are the one element allowed to sit
above everything else.

| Button | Gradient | Meaning |
|---|---|---|
| Directions | `#ff7a9c → #e8365f` | place |
| Call | `#7b4cf0 → #4d1fb0` | the site's violet, so it reads as "us" |
| WhatsApp | `#3ed37b → #1faa55` | WhatsApp's own green, because recognition beats palette purity |

**Sizing.** 54px circles with a 12px gap, at `right:22px bottom:22px`. Below
520px: 48px circles, 10px gap, `right:14px bottom:14px`, tooltips off.

**Motion.** Each button lifts 3px and scales 1.06 on hover or keyboard focus. On
load they fade up in sequence — WhatsApp first, then call at 80ms, directions at
160ms — so the eye lands on the green one. All of it is disabled under
`prefers-reduced-motion`.

**Tooltips.** A dark pill slides out to the left on hover and on `:focus-visible`,
with a rotated square as the arrow. Hidden entirely on mobile, where there is no
hover and the icons are unambiguous.

**Two rules if you touch this.** The stack sits at `z-index:120`; anything that
must appear over it needs more. And the toast is pushed to `bottom:78px` below
600px so it never lands underneath the buttons — if you add another
bottom-anchored element, check it against them at 390px.

Green for WhatsApp is a deliberate exception to the palette. Users identify that
green as "WhatsApp" faster than they read any label, and on a site whose entire
funnel is one tap into a chat, recognition is worth more than consistency.
