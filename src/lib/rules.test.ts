import { describe, expect, it } from 'vitest';
import { checkRules, estimateGrade, verdict } from './rules';
import type { Nutrition } from '../types';

const n = (p: Partial<Nutrition>): Nutrition => ({ kcal: 0, fat: 0, satFat: 0, carbs: 0, sugar: 0, fiber: 0, protein: 0, salt: 0, ...p });

const kwark = n({ kcal: 52, carbs: 4, sugar: 4, protein: 9, salt: 0.1 });
const stroopwafel = n({ kcal: 460, fat: 21, satFat: 14, carbs: 63, sugar: 31, fiber: 3.5, protein: 3.5, salt: 0.6 });
const peanutButter = n({ kcal: 579, fat: 47, satFat: 6.2, carbs: 12, sugar: 5.9, fiber: 9.2, protein: 27, salt: 0 });
const broccoli = n({ kcal: 34, fat: 0.4, satFat: 0.1, carbs: 4, sugar: 1.7, fiber: 2.6, protein: 2.8, salt: 0.05 });

describe('verdict', () => {
  it('rates lean high-protein dairy as great', () => expect(verdict(kwark)).toBe('great'));
  it('rates a stroopwafel as a treat', () => expect(verdict(stroopwafel)).toBe('treat'));
  it('does not punish mostly-unsaturated fat', () => {
    expect(checkRules(peanutButter)[0].level).toBe('ok');
    expect(verdict(peanutButter)).toBe('ok');
  });
  it('handles zero-calorie products', () => expect(verdict(n({}))).toBe('ok'));
});

describe('estimateGrade', () => {
  it('matches the label for known products', () => {
    expect(estimateGrade(kwark)).toBe('A');
    expect(estimateGrade(stroopwafel)).toBe('E');
    expect(estimateGrade(broccoli)).toBe('A');
  });
});
