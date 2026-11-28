import type { Grade, Nutrition } from '../types';

/**
 * The ground rules, checked per 100 g:
 *  - avoid LDL cholesterol  -> keep saturated fat low (the main dietary driver of LDL;
 *    dietary cholesterol itself is not on EU labels)
 *  - high in protein        -> share of calories that comes from protein
 *  - low in sugar
 */
export type Level = 'good' | 'ok' | 'bad';
export type Verdict = 'great' | 'ok' | 'treat';

export interface RuleCheck {
  key: 'satFat' | 'protein' | 'sugar';
  label: string;
  level: Level;
  detail: string;
}

export const LIMITS = {
  satFat: { good: 1.5, ok: 5 }, // g/100g — EU "low saturated fat" claim / UK traffic-light "high"
  sugar: { good: 5, ok: 10 }, // g/100g — EU "low sugar" claim / our own ceiling
  proteinEnergy: { good: 0.2, ok: 0.12 }, // share of kcal — EU "high protein" / "source of protein"
} as const;

const fmt = (n: number) => (Math.round(n * 10) / 10).toString();

export function proteinEnergyShare(n: Nutrition): number {
  return n.kcal > 0 ? Math.min(1, (n.protein * 4) / n.kcal) : 0;
}

export function checkRules(n: Nutrition): RuleCheck[] {
  let sat: Level = n.satFat <= LIMITS.satFat.good ? 'good' : n.satFat <= LIMITS.satFat.ok ? 'ok' : 'bad';
  let satDetail = `${fmt(n.satFat)} g saturated fat`;
  // Nuts, oily fish, olive oil: over the limit, but the fat is mostly unsaturated, which lowers LDL.
  if (sat === 'bad' && n.fat > 0 && n.satFat / n.fat < 0.25) {
    sat = 'ok';
    satDetail += ', but mostly unsaturated fat';
  }

  const sugar: Level = n.sugar <= LIMITS.sugar.good ? 'good' : n.sugar <= LIMITS.sugar.ok ? 'ok' : 'bad';

  const share = proteinEnergyShare(n);
  const protein: Level = share >= LIMITS.proteinEnergy.good ? 'good' : share >= LIMITS.proteinEnergy.ok ? 'ok' : 'bad';

  return [
    { key: 'satFat', label: 'LDL', level: sat, detail: satDetail },
    { key: 'protein', label: 'Protein', level: protein, detail: `${fmt(n.protein)} g protein · ${Math.round(share * 100)}% of calories` },
    { key: 'sugar', label: 'Sugar', level: sugar, detail: `${fmt(n.sugar)} g sugar` },
  ];
}

/** great = passes everything; ok = nothing harmful (protein may be low, e.g. vegetables); treat = breaks a rule. */
export function verdict(n: Nutrition): Verdict {
  const [sat, protein, sugar] = checkRules(n);
  if (sat.level === 'bad' || sugar.level === 'bad') return 'treat';
  return protein.level === 'good' && sat.level === 'good' && sugar.level === 'good' ? 'great' : 'ok';
}

const points = (value: number, thresholds: number[]) => thresholds.filter((t) => value > t).length;
const steps = (step: number, count: number) => Array.from({ length: count }, (_, i) => step * (i + 1));

/**
 * Estimates the Nutri-Score (2023 algorithm, general foods) from label values, for products that
 * carry no score. Fruit/vegetable content is not on the label so it scores 0 here, and drinks,
 * cheese and fats use different tables — treat the result as an approximation.
 */
export function estimateGrade(n: Nutrition): Grade {
  const negative =
    points(n.kcal * 4.184, steps(335, 10)) +
    points(n.sugar, [3.4, 6.8, 10, 14, 17, 20, 24, 27, 31, 34, 37, 41, 44, 48, 51]) +
    points(n.satFat, steps(1, 10)) +
    points(n.salt, steps(0.2, 20));
  const fiber = points(n.fiber ?? 0, [3.0, 4.1, 5.2, 6.3, 7.4]);
  const protein = points(n.protein, [2.4, 4.8, 7.2, 9.6, 12, 14, 17]);
  const score = negative >= 11 ? negative - fiber : negative - fiber - protein;
  if (score <= 0) return 'A';
  if (score <= 2) return 'B';
  if (score <= 10) return 'C';
  if (score <= 18) return 'D';
  return 'E';
}
