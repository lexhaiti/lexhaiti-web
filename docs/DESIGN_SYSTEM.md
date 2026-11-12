# LexHaïti — Design system

This file exists because `tailwind.config.ts` pointed at it and it was not
here. A rule that points at nothing is not a rule: the config said flag red
was "reserved for national-identity moments" and that amber was "the default
accent", and in practice the site used 378 generic reds, 387 ambers and the
flag red nine times.

Everything below is measured, not asserted. Where a number appears, it was read
out of the rendered page.

## 1 · Colour

Three colours carry meaning. Everything else is a neutral.

| | Token | Light | Dark | What it means |
|---|---|---|---|---|
| Navy | `primary` | `229 70% 17%` | `229 70% 72%` | **Action.** Links, buttons, anything you can click. |
| Flag red | `national` | `#D21034` | `#D21034` | **Identity.** The wordmark, Moniteur marks, national markers. |
| | `national-text` | `349 86% 44%` | `349 81% 65%` | The same red as type. |
| Gold | `gold` | `38 92% 30%` | `45 85% 70%` | **Status.** Drafts, unreviewed Kreyòl, editorial notices. |

### Flag red is the only red

There is no second red. Errors, warnings and destructive actions use the same
`national` family; what separates an error from the nation is the icon and the
sentence, not the hue. This is a deliberate trade, taken by the owner: the
alternative was a second red near-identical to the first (the old
`--destructive`, `349 86% 44%`, was the flag red to two decimal places), which
told the reader nothing.

**`national` itself never changes between themes.** A flag does not change
colour in the dark. Marks and fills keep `#D21034` in both.

**`national-text` does change**, because it must. `#D21034` measures **3.46:1**
on the dark card — below AA for type. The dark value is the same hue lifted to
65% lightness and measures **5.80:1** there.

### Gold is status, never action and never error

Gold sits at 30% lightness in the light theme, not at the amber-500 brightness
it replaced, because it has to carry type: **5.41:1** on white, **5.19:1** on
its own surface. If something gold is clickable, the click target is navy and
the gold is the state beside it.

### Surfaces and borders

Each family has three members: the colour itself, a `-surface` for tinted
blocks and a `-border` for their edges. Use those instead of reaching for
`red-50` or `amber-200`.

```
bg-national-surface   border-national-border   text-national-text
bg-gold-surface       border-gold-border       text-gold
```

### Neutrals

`background` · `foreground` · `foreground-secondary` · `muted` ·
`muted-foreground` · `card` · `border` · `band` · `panel`.

Three text weights, with their measured contrast on the light and dark card:

| | Light | Dark |
|---|---|---|
| `foreground` | 19.8:1 | 18.8:1 |
| `foreground-secondary` | 10.6:1 | 14.7:1 |
| `muted-foreground` | 6.7:1 | 10.6:1 |

Do not write `text-slate-500` or `bg-gray-50`. The greys drifted to 3 896
hand-written values once; about 1 500 remain, nearly all of them painting type
onto dark surfaces, where a light grey is the intended value.

### Standing rule

**No coloured left-border accents.** An instruction from the owner, given
twice. Use a surface, a badge or a rule above — never a stripe down the left
edge.

## 2 · Typography

**Albert Sans** for the interface, **Source Serif 4** for legal text. Both are
self-hosted through `next/font`; nothing blocks on Google Fonts.

Six steps:

```
12 · 14 · 16 · 20 · 28   +   40 / 48 / 60 / 72 for display
```

Before this the landing page alone rendered eleven sizes, eight of them between
11 and 18px in one-pixel increments. `lg` and `xl` both resolve to 20; `2xl`
and `3xl` both to 28. Two names for one step is the price of having a step.

The scale is defined in `tailwind.config.ts` **with line heights**. Overriding
`fontSize` without them drops Tailwind's defaults and every block inherits its
parent's leading.

**12px is the floor for functional text.** Anything a reader must act on or
read lives at 12 or above.

## 3 · Measure

Body text is capped so a line stays trackable — the eye loses the start of the
next line past about 85 characters.

The one exception is the law reader, where the article text fills its card by
the owner's decision: 157 characters per line at 1440px, 183 at 1920px. It is
recorded here so nobody files it as a bug.

## 4 · Space and shape

| | |
|---|---|
| Radius | One value, `--radius: 0.375rem` (6px). Pills only where a thing is genuinely a pill. |
| Section rhythm | 80px top, 80px bottom. The hero's floor is half that, because a free-standing card does not need the full interval twice. |
| Gutter | 2rem below 1280px, 3.5rem above. Logo, content and footer sit on the same edge at every width. |
| Max width | `102rem`, one unlayered rule. The page grows with the viewport up to it; above ~1670px only the typography keeps scaling. |

## 5 · Scaling

The root font ramps 16px → 18px between 1512px and 2560px, in percent so a
reader who raised their browser's default keeps the increase on top. Everything
sized in `rem` — type, spacing, icons, radii, max-widths — grows with it. That
is the only knob; there is no breakpoint per component.

## 6 · Themes

Dark is a first-class theme, not an inversion. Every token has both values, and
anything hand-written with a `dark:` variant beside a raw colour is drift, not
design.

## What this file is not

It is not a component catalogue and not a pattern library. It records the
decisions that are expensive to re-litigate: what the colours mean, how big the
type gets, and where the page's edges are.
