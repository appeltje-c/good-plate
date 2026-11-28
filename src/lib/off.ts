import type { Grade, Nutrition } from '../types';

/** What a barcode lookup yields; the user completes the rest (meals, cravings) in the form. */
export interface ScannedProduct {
  barcode: string;
  name: string;
  brand: string;
  quantity?: string;
  image?: string;
  /** Null when the label values are missing or incomplete in the database. */
  nutrition: Partial<Nutrition>;
  /** Nutri-Score as printed on the pack, when known. */
  grade?: Grade;
}

const FIELDS = 'code,product_name,product_name_nl,brands,quantity,nutriscore_grade,nutriments,image_front_url';

const num = (v: unknown): number | undefined => {
  const n = typeof v === 'string' ? Number(v) : v;
  return typeof n === 'number' && Number.isFinite(n) ? Math.round(n * 100) / 100 : undefined;
};

/** Looks a barcode up in Open Food Facts. Returns null when the product is unknown. */
export async function lookupBarcode(barcode: string): Promise<ScannedProduct | null> {
  const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(barcode)}.json?fields=${FIELDS}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Lookup failed (${res.status})`);
  const json = await res.json();
  const p = json.product;
  if (!p || json.status === 0) return null;
  const n = p.nutriments ?? {};
  const kcal = num(n['energy-kcal_100g']) ?? (num(n['energy-kj_100g']) != null ? Math.round(num(n['energy-kj_100g'])! / 4.184) : undefined);
  const grade = typeof p.nutriscore_grade === 'string' && /^[a-e]$/.test(p.nutriscore_grade) ? (p.nutriscore_grade.toUpperCase() as Grade) : undefined;
  return {
    barcode,
    name: p.product_name_nl || p.product_name || '',
    brand: (p.brands ?? '').split(',')[0].trim(),
    quantity: p.quantity || undefined,
    image: p.image_front_url || undefined,
    nutrition: {
      kcal,
      fat: num(n.fat_100g),
      satFat: num(n['saturated-fat_100g']),
      carbs: num(n.carbohydrates_100g),
      sugar: num(n.sugars_100g),
      fiber: num(n.fiber_100g) ?? null,
      protein: num(n.proteins_100g),
      salt: num(n.salt_100g),
    },
    grade,
  };
}
