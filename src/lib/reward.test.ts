import { describe, expect, it } from 'vitest';
import { rewardState } from './reward';
import { addDays } from './dates';
import type { LogEntry, Product } from '../types';

const product = (id: string, treat: boolean) => ({ id, treat }) as Product;
const products = [product('good', false), product('treat', true)];
const today = '2026-11-28';
const entry = (offset: number, productId: string): LogEntry => ({ id: `${offset}${productId}`, date: addDays(today, offset), meal: 'dinner', productId });

describe('rewardState', () => {
  it('unlocks after six good days', () => {
    const log = [-5, -4, -3, -2, -1, 0].map((o) => entry(o, 'good'));
    expect(rewardState(log, products, today)).toMatchObject({ goodDays: 6, unlocked: true });
  });
  it('resets when a treat is eaten', () => {
    const log = [...[-6, -5, -4, -3, -2].map((o) => entry(o, 'good')), entry(-1, 'treat'), entry(0, 'good')];
    const state = rewardState(log, products, today);
    expect(state).toMatchObject({ goodDays: 1, unlocked: false });
    expect(state.week.map((d) => d.status)).toEqual(['good', 'good', 'good', 'good', 'good', 'treat', 'good']);
  });
  it('counts a day with a treat as a treat day even with good food', () => {
    expect(rewardState([entry(0, 'good'), entry(0, 'treat')], products, today).goodDays).toBe(0);
  });
});
