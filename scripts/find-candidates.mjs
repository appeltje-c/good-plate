// Pulls the most-scanned Albert Heijn products (plus a few A-brands sold at AH) from
// Open Food Facts, keeping only entries with complete nutrition and a photo.
// Usage: node scripts/find-candidates.mjs > candidates.json
const UA = 'good-plate-app/0.1 (personal product library)';
const fields = 'code,product_name,product_name_nl,brands,quantity,nutriscore_grade,nutriments,image_front_url,categories_tags';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const queries = [
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((page) => `brands_tags=albert-heijn&page=${page}`),
  ...['arla', 'ehrmann', 'optimel', 'alpro', 'melkunie', 'john-west', 'quorn', 'tony-s-chocolonely', 'ben-jerry-s', 'lay-s', 'barebells', 'upfront']
    .map((b) => `brands_tags=${b}&countries_tags_en=netherlands&page=1`),
];
const out = [];
for (const q of queries) {
  const url = `https://world.openfoodfacts.org/api/v2/search?${q}&sort_by=unique_scans_n&page_size=200&fields=${fields}`;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const json = await (await fetch(url, { headers: { 'User-Agent': UA } })).json();
      for (const p of json.products ?? []) {
        const n = p.nutriments ?? {};
        const name = p.product_name_nl || p.product_name;
        if (!name || !p.image_front_url) continue;
        if ([n['energy-kcal_100g'], n.fat_100g, n['saturated-fat_100g'], n.carbohydrates_100g, n.sugars_100g, n.proteins_100g, n.salt_100g].some((v) => v == null)) continue;
        out.push({ code: p.code, name, brands: p.brands, qty: p.quantity, grade: p.nutriscore_grade,
          kcal: n['energy-kcal_100g'], fat: n.fat_100g, sat: n['saturated-fat_100g'], carbs: n.carbohydrates_100g,
          sugar: n.sugars_100g, fiber: n.fiber_100g ?? null, protein: n.proteins_100g, salt: n.salt_100g,
          image: p.image_front_url, cats: (p.categories_tags ?? []).slice(-3) });
      }
      console.error('ok', q, json.products?.length);
      break;
    } catch (e) { console.error('fail', q, e.message); await sleep(15000); }
  }
  await sleep(7000);
}
console.log(JSON.stringify(out));
