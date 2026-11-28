# Good Plate design and feature spec

Good Plate helps someone with dangerously high cholesterol eat safely. Everything in the design
follows from one priority order:

1. **Saturated fat is the danger.** It raises LDL cholesterol. It is the loudest thing on every
   product and in every count, and the only value that is ever shown in solid red.
2. **Sugar should stay low**, but normal intake is not life-threatening. It is shown, with a
   level, in a quiet style. It never goes red; at worst it is amber.
3. **Carbs** are counted against a range (too low, OK, too much), in the same quiet style.
4. **Protein is information only.** Show the amount; never colour it, never warn about it.

This is a tracking aid, not medical advice. The limits below are general reference values; the
user's own limit comes from their doctor and can be set on the targets screen.

## Files

- `theme.ts`: the look as a React + MUI theme. Drop-in replacement for `src/theme.ts` (change
  its types import to `./types`). Type-checks and builds against MUI 9.
- `canvas/`: the screens. `canvas.json` is the index; each `.dc.html` is one screen in plain
  HTML with inline styles, so sizes, radii, colours and copy can be read straight from it. The
  accent appears as `{{accent}}`; it is `#9D8CFF`. Product photos are grey placeholder tiles; the
  app keeps its real photos.

| File | Screen |
| --- | --- |
| `Main` | Today: week progress and the four meals |
| `Library` | Product library, everyday shelf |
| `Treats` | Treat shelf with the "Treat earned" banner |
| `Product` | Product sheet |
| `Add` | Add a product (scan or type a barcode) |
| `Scanner` | Camera scanner |
| `Form` | New / edit product form |
| `List` | Shopping list |
| `Count` | Intake count for one day |
| `Amount` | "How much?" sheet: units of a product, plus things on top |
| `CountWeek` | Intake count for a week |
| `Targets` | Daily targets and the advice behind them |

## Implementing this

1. Replace `src/theme.ts` with `theme.ts` and add the font link (under Type) to `index.html`.
2. Rebuild each screen to match its `.dc.html`.
3. Build the features below. The canvas shows what they look like; this file says how they work.

## Look

Dark ink-violet ground and one violet accent. Soft and borderless: surfaces are separated by
tone, not lines.

| Token | Value | Use |
| --- | --- | --- |
| ground | `#0E0D14` | app background |
| surface | `#191724` | cards, sheets, inputs |
| raised | `#252236` | quiet buttons, nav bar, tiles on a surface |
| line | `#2E2B40` | dividers, bar tracks |
| text | `#F3F1FA` | primary text |
| muted | `#A9A6BD` | secondary text |
| accent | `#9D8CFF` | primary actions, selection, good days, treat shelf (text on it `#0E0D14`) |
| good | `#7BE495` on `#1B2A22` | OK |
| careful | `#F5C451` on `#2E2716` | borderline, too low, and "too much" for sugar and carbs |
| over | `#0E0D14` on solid `#FF8572` | saturated fat over the line or over its daily limit, nothing else |

Shape: cards 24, hero cards 28, sheets 32, inputs 16, buttons and chips fully rounded. Touch
targets 44 px or more.

### Type

- Sora: headings and big numbers
- Inter: text

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@400..800&family=Inter:wght@400..700&display=swap">
```

## Feature: saturated fat on every product

Uses the existing rule in `src/lib/rules.ts` (per 100 g):

| Saturated fat per 100 g | Level | Label | Style |
| --- | --- | --- | --- |
| up to 1.5 g | good | OK | green tint, check icon |
| over 1.5 g, up to 5 g | ok | Careful | amber tint, warning icon |
| over 5 g | bad | Over the line | solid red, cross icon |

The existing exception stays: over 5 g but mostly unsaturated fat (saturated under 25% of total
fat, such as nuts and oily fish) counts as Careful, not Over the line.

- **Product card** (`Library`, `Treats`): a full-width saturated fat block with the value in
  large type and the label with its icon. Below it, small: a sugar chip (green / amber, never
  red) and the protein amount as plain grey text.
- **Product sheet and form** (`Product`, `Form`): one large "Saturated fat" block with the
  value, the label, and a three-zone scale (OK, Careful from 1.5 g, Over the line 5 g+) with a
  marker at this product. Below it two quiet tiles: Sugar (value chip, "low is 5 g or less") and
  Protein (value, share of calories, "for information"). These replace the three equal alerts in
  `RuleChecks`.
- **Today** meal tiles show saturated fat and sugar of the chosen product, not protein.
- Level is always given by label and icon as well as colour.

Cholesterol itself is not on EU labels, so saturated fat is the measure throughout.

## Feature: counting intake

A fifth tab, **Count**, totals saturated fat, sugar and carbs for what was eaten.

### Amounts

- A logged item is a product plus an amount: a number of units, or grams.
- Each product has an optional **unit**: a name and a weight, e.g. "cracker = 10 g". Without a
  unit the amount is entered in grams. The unit is edited on the "How much?" sheet.
- Contribution of an item = grams eaten x value per 100 g / 100, for saturated fat, sugar and
  carbs. Grams eaten = units x unit weight.
- **"How much?" sheet** (`Amount`): unit switch (the product's unit, or gram), a large stepper
  for the count, and "On top": other products eaten with it, each with its own stepper (the
  example is margarine and peanut butter on crackers). "Add another product" picks from the
  library. "This adds to today" shows the combined saturated fat, sugar and carbs, live. The
  button logs every line to the meal.
- The sheet opens when a product is chosen for a meal, and when an item on the count is tapped.
- The unit weights in the canvas (cracker 10 g, margarine 5 g, peanut butter 15 g) and the
  margarine's values (8 g saturated fat per 100 g) are examples, not data.

### Day (`Count`)

- Previous / next day arrows; Day / Week switch; a button to the targets.
- **Saturated fat hero**: total, the daily limit, how much is left, a bar, and a status.
- **Sugar** and **Carbs**: two smaller tiles with total, target, bar and status.
- **Eaten**: items grouped by meal. A group shows its totals (saturated fat first) and expands
  to its items; each item has a stepper to change the amount and shows its saturated fat.

### Status

| Nutrient | Too low | OK | Too much |
| --- | --- | --- | --- |
| Saturated fat | never | total at or under the limit | total over the limit (solid red) |
| Sugar | never | at or under the limit | over the limit (amber) |
| Carbs | under "from" (amber) | within the range | over "to" (amber) |

All units of all items of the day count towards the day's totals.

### Week (`CountWeek`)

- Previous / next week arrows. One card per nutrient, saturated fat first.
- Each card: seven bars (Monday to Sunday) with the value above each, a dashed line at the
  limit (for carbs a band for the range), the **average per day** and its status.
- Average = mean of the days that have at least one logged item. Days with nothing logged are
  left out and drawn as a flat stub. The current day counts with what is logged so far.
- A bar is coloured by that day's status, using the table above.

### Targets (`Targets`)

- **About you**: gender, weight (kg), height (cm), age and activity level. Age and activity are
  needed for the energy estimate; the original request named gender, weight and height.
- **Advised energy** (kcal a day), Mifflin-St Jeor: `10 x kg + 6.25 x cm - 5 x age + 5` for
  men, `- 161` instead of `+ 5` for women, times an activity factor (sedentary 1.2, light 1.375,
  moderate 1.55, very active 1.725). This formula and its factors were written from memory and
  not checked against a source here: verify before shipping.
- **Advised targets** follow from the energy (9 kcal per g of fat, 4 kcal per g of carbs or
  sugar):

| Target | Advice | Source |
| --- | --- | --- |
| Saturated fat, standard | at most 10% of energy | WHO, 2023 guideline |
| Saturated fat, strict | at most 6% of energy | American Heart Association |
| Sugar | at most 10% of energy | WHO, 2015 guideline (free sugars) |
| Carbs | 45 to 60% of energy | EFSA dietary reference values |

- Every target can be nudged with its stepper. A changed target shows "Back to advice".
- Saturated fat has a Standard / Strict switch. Default for this app is **Strict**. The copy
  tells the user to ask their doctor which limit fits them.
- Example in the canvas: man, 82 kg, 182 cm, 40, light activity gives 2,423 kcal: saturated fat
  27 g standard or 16 g strict, sugar 61 g (set to 50 g by hand), carbs 273 to 364 g.
- Labels give total sugars, the WHO limit is for free sugars, so the count runs high for dairy
  and fruit. That errs on the careful side.

### Data this needs

- `Product`: `carbs` is already there; add `unit?: { name: string; grams: number }`.
- `LogEntry`: add `grams: number` and `units?: number`.
- A `profile` (gender, weight, height, age, activity) and `targets` (saturated fat max and
  mode, sugar max, carbs from / to, each with an "overridden" flag) in the store.
- A pure `intake` module next to `rules.ts`: contribution, day totals, status, week averages,
  advised targets. Unit-test it like `rules.ts`.

## Feature: shopping list (`List`)

- Any product can be put on the list from its sheet ("Add to shopping list"). Adding a product
  that is already on the list does nothing.
- The list is a tab. Tick an item in the store and it drops to "In the basket", struck through;
  untick to move it back. "Clear ticked" removes the ticked items. The header counts ticked of
  total and has a button to add from the library.
- Needs a `shopping` list in the store: product id and `checked`.

## Navigation

Five tabs in a floating pill: Library, Today, Count, List, Add. The selected tab shows icon and
label on the accent; the others show the icon only.

## Beyond the theme

The theme covers colours, type, radii and component defaults. These need screen changes:

- Nav: the floating pill (the wrapping `Paper` in `App.tsx` must be inset and rounded) and the
  two new tabs
- Today: progress ring, week tiles, meals as a 2x2 tile grid; a treat day is an outlined violet
  dot with a gift, a good day a filled one with a check
- Library: 2-column photo-first cards with the saturated fat block; filters behind one button
- Product sheet and form: the saturated fat block and scale; "Add to shopping list"
- Treat shelf: the violet "Treat earned" banner
- Add and Scanner: viewfinder illustration and corner marks
- Form: label-inside fields (the app uses outlined MUI text fields)
- Count, How much, Week, Targets and Shopping list are new screens
