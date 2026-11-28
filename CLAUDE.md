# good-plate

A PWA (also shipped to iOS and Android through Capacitor) that holds a personal library of
products that are OK to eat, so choosing breakfast, lunch and dinner starts from a product
rather than a recipe. Stack: Vite, TypeScript, React, MUI 9, Zustand,
Capacitor. All styling goes through `src/theme.ts`; screens only use MUI components and theme
tokens, and the app is laid out as a phone-wide column.

## Ground rules the app enforces

Checked per 100 g in `src/lib/rules.ts`:

1. **Avoid LDL cholesterol** — saturated fat is the proxy (it drives LDL; dietary cholesterol is
   not on EU labels). Good ≤ 1.5 g, bad > 5 g, unless the fat is mostly unsaturated (nuts, fish).
2. **High in protein** — share of calories from protein. Good ≥ 20 %, OK ≥ 12 %.
3. **Low in sugar** — good ≤ 5 g, bad > 10 g.

A product that breaks rule 1 or 3 is suggested as a **treat**. Treats live on their own shelf and
are the weekly reward: 6 good days (something logged, no treat) earn one, and eating one resets
the count (`src/lib/reward.ts`).

Cravings must be served or the diet fails: every product can be tagged **sweet**, **salty** or
**gravy**, and the library filters on those.

## Rating

Products carry an A–E grade, the Nutri-Score Albert Heijn prints on the pack. `gradeSource` says
where it came from: `label` (from the pack via Open Food Facts), `estimated` (computed by
`estimateGrade`, Nutri-Score 2023 general-food tables, without the fruit/vegetable component) or
`manual` (set by hand in the form).

## Layout

```
src/
├── theme.ts            MUI theme: the one place a new design is applied
├── types.ts            Product, Nutrition, LogEntry, meal/craving lists
├── data/seed.ts        starter library: real Albert Heijn products (Open Food Facts data)
├── lib/                rules + grade estimate, reward logic, barcode lookup, photo resize
├── store/useStore.ts   Zustand store, persisted to IndexedDB (idb-keyval)
├── components/         ProductCard, ProductSheet, ProductForm, Scanner, …
└── screens/            Library, Today, Add
scripts/
├── find-candidates.mjs pulls popular AH products from Open Food Facts for curating the seed
└── make-icons.mjs      regenerates public/icon-*.png
```

## Notes

- Barcode scanning uses the camera through `@zxing/browser` in the web view, so the same code
  runs in the PWA and in both native shells. Camera permission strings live in
  `ios/App/App/Info.plist` and `android/app/src/main/AndroidManifest.xml`.
- Product data and photos come from Open Food Facts (`src/lib/off.ts`). Photos the user takes are
  stored as small JPEG data URLs, which is why persistence is IndexedDB and not localStorage.
- The seed only applies on first launch; after that the persisted library wins.

## Commands

```
npm run dev          # http://localhost:5183
npm test             # unit tests for the rules and reward logic
npm run build
npm run cap:ios      # build, sync, open Xcode
npm run cap:android  # build, sync, open Android Studio
```
