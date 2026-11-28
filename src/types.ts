export type Meal = 'breakfast' | 'lunch' | 'dinner' | 'snack';
export type Craving = 'sweet' | 'salty' | 'gravy';
export type Grade = 'A' | 'B' | 'C' | 'D' | 'E';

/** Where the A–E grade comes from: the Nutri-Score on the pack, our own estimate, or set by hand. */
export type GradeSource = 'label' | 'estimated' | 'manual';

/** Nutritional values per 100 g (or 100 ml), as printed on the label. */
export interface Nutrition {
  kcal: number;
  fat: number;
  satFat: number;
  carbs: number;
  sugar: number;
  fiber: number | null;
  protein: number;
  salt: number;
}

export interface Product {
  id: string;
  barcode?: string;
  name: string;
  brand: string;
  quantity?: string;
  /** Remote URL (Open Food Facts) or a data: URL for photos taken with the phone. */
  image?: string;
  nutrition: Nutrition;
  grade: Grade;
  gradeSource: GradeSource;
  meals: Meal[];
  cravings: Craving[];
  /** Less healthy: only for the weekly reward. */
  treat: boolean;
  favorite: boolean;
  notes?: string;
  createdAt: number;
}

export interface LogEntry {
  id: string;
  /** Local date, YYYY-MM-DD. */
  date: string;
  meal: Meal;
  productId: string;
}

export const MEALS: { id: Meal; label: string }[] = [
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'dinner', label: 'Dinner' },
  { id: 'snack', label: 'Snack' },
];

export const CRAVINGS: { id: Craving; label: string }[] = [
  { id: 'sweet', label: 'Sweet' },
  { id: 'salty', label: 'Salty' },
  { id: 'gravy', label: 'Gravy' },
];

export const GRADES: Grade[] = ['A', 'B', 'C', 'D', 'E'];
