# Good Plate design: "Night shift"

Dark, near-black ground with one acid-lime accent, a coral accent reserved for treats, and the
official Nutri-Score colours for grades.

## Files

- `theme.ts`: the design as a React + MUI theme. Drop-in replacement for `src/theme.ts`
  (change its types import to `./types`). Type-checks and builds against MUI 9.
- `canvas/`: source of the Claude Design canvas with the five screens (Today, Library, Product
  sheet, Add a product, Treat earned). `canvas.json` is the index; each `.dc.html` is one screen.

## Variations (in review)

Three alternative directions, Today and Library each, in `canvas/Var*.dc.html`. `theme.ts` still
implements the first (lime) look until one is picked.

| | Primary | Ground | Style | Type |
| --- | --- | --- | --- | --- |
| A Violet | `#9D8CFF` | dark `#0E0D14` | soft, borderless, progress ring, 2-column tiles, floating pill nav | Sora, Inter |
| B Tomato | `#FF5A36` | light `#F3EFE6` | hard edges, 2 px ink borders, offset shadows, uppercase | Archivo Black, Archivo, Space Mono |
| C Cobalt | `#2B50FF` | light `#F4F6FB` | airy, soft shadows, serif display, centre add button | Instrument Serif, Instrument Sans |

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| ground | `#0C0E0B` | app background |
| surface | `#161914` | cards, sheet, inputs |
| raised | `#23281F` | quiet buttons, empty day dots |
| line | `#2B3027` | borders, dividers |
| text | `#F2F4EC` | primary text |
| muted | `#A7AD9A` | secondary text |
| accent | `#C8F53C` | primary actions, selection, good days (text on it: `#10130A`) |
| treat | `#FF9B6A` | treat shelf, treat days |
| good / ok / bad | `#7BE495` / `#F5C451` / `#FF8572` | rule levels |

Shape: cards 20, inputs 16, sheet 28, buttons and chips fully rounded. Touch targets 44 px or more.

## Type

- Bricolage Grotesque: headings and big numbers
- DM Sans: text
- DM Mono: nutrition values, captions, overlines

Load them in `index.html`:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,400..700&display=swap">
```

## Beyond the theme

These parts of the drawn screens need small changes in the screens themselves:

- Today: the large `5/6` numeral in the reward card
- Product sheet: the three rule tiles (the app shows them as alerts)
- Treat shelf: the coral "Treat earned" banner
- Add: the viewfinder illustration above the scan button
