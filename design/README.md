# Good Plate design: Violet

Dark ink-violet ground, one violet accent (treats use it too), and the official
Nutri-Score colours for grades. Soft and borderless: surfaces are separated by tone, not lines.

## Implementing this

1. Replace `src/theme.ts` with `theme.ts` from this folder (types import becomes `./types`) and
   add the font link below to `index.html`.
2. Rebuild each screen to match its `.dc.html` in `canvas/`. Those files are plain HTML with
   inline styles, so sizes, radii, colours and copy can be read straight from them. The accent
   appears as `{{accent}}`; it is `#9D8CFF`.
3. Make the screen changes listed under "Beyond the theme" and build the shopping list.

Product photos in the canvas are grey placeholder tiles; the app keeps its real photos.

## Files

- `theme.ts`: the design as a React + MUI theme. Drop-in replacement for `src/theme.ts`
  (change its types import to `./types`). Type-checks and builds against MUI 9.
- `canvas/`: source of the Claude Design canvas. `canvas.json` is the index; each `.dc.html` is
  one screen: `Main` (Today), `Library`, `Treats` (treat earned), `Product` (sheet), `Add`,
  `Scanner`, `Form` (new product), `List` (shopping list).

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| ground | `#0E0D14` | app background |
| surface | `#191724` | cards, sheet, inputs |
| raised | `#252236` | quiet buttons, nav bar, tiles on a surface |
| line | `#2E2B40` | dividers, progress track |
| text | `#F3F1FA` | primary text |
| muted | `#A9A6BD` | secondary text |
| accent | `#9D8CFF` | primary actions, selection, good days, treat shelf (text on it: `#0E0D14`) |
| good / ok / bad | `#7BE495` / `#F5C451` / `#FF8572` | rule levels |

Rule values are chips: good and borderline are tinted (`#1B2A22`, `#2E2716`) with coloured text,
over the limit is a solid `#FF8572` chip with dark text, so the levels differ by fill and not
only by hue.

Shape: cards 24, hero cards 28, sheet 32, inputs 16, buttons and chips fully rounded. Touch
targets 44 px or more.

## Type

- Sora: headings and big numbers
- Inter: text

Load them in `index.html`:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@400..800&family=Inter:wght@400..700&display=swap">
```

## Shopping list (new feature)

Not in the app yet. Any product can be put on the list from its sheet ("Add to shopping list").
The list is a fourth tab: tick an item in the store and it drops to "In the basket"; "Clear
ticked" removes the ticked ones. Needs a `shopping` list in the store (product id + checked), a
`ListScreen`, a fourth `BottomNavigationAction`, and the button in `ProductSheet`.

## Beyond the theme

These parts of the drawn screens need changes in the screens themselves:

- Nav: the floating pill (the theme styles the bar and the selected pill; floating it needs the
  wrapping `Paper` in `App.tsx` inset and rounded)
- Today: the progress ring, the week tiles, and meals as a 2x2 tile grid
- Library: the 2-column photo-first product cards, and filters behind one button
- Product sheet and form: the three rule tiles (the app shows them as alerts)
- Treat shelf: the violet "Treat earned" banner
- Today: a treat day is an outlined violet dot with a gift, a good day a filled one with a check
- Add and Scanner: the viewfinder illustration and corner marks
- Form: label-inside fields (the app uses outlined MUI text fields)
