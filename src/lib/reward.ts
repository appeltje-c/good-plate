import type { LogEntry, Product } from '../types';
import { addDays } from './dates';

export type DayStatus = 'good' | 'treat' | 'empty';

export interface RewardState {
  /** Good days since the last treat. */
  goodDays: number;
  needed: number;
  unlocked: boolean;
  /** Status of the last 7 days, oldest first. */
  week: { date: string; status: DayStatus }[];
}

/** Good days needed before a treat is earned: a clean week minus the treat day itself. */
export const GOOD_DAYS_NEEDED = 6;

/**
 * A day is "good" when something was logged and none of it was a treat.
 * Every treat resets the counter, earned or not.
 */
export function rewardState(log: LogEntry[], products: Product[], today: string): RewardState {
  const treatIds = new Set(products.filter((p) => p.treat).map((p) => p.id));
  const status = new Map<string, DayStatus>();
  for (const e of log) {
    if (treatIds.has(e.productId)) status.set(e.date, 'treat');
    else if (!status.has(e.date)) status.set(e.date, 'good');
  }
  const days = [...status.entries()].filter(([date]) => date <= today);
  const lastTreat = days.filter(([, s]) => s === 'treat').map(([d]) => d).sort().at(-1) ?? '';
  const goodDays = days.filter(([d, s]) => s === 'good' && d > lastTreat).length;
  const week = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(today, i - 6);
    return { date, status: status.get(date) ?? ('empty' as DayStatus) };
  });
  return { goodDays, needed: GOOD_DAYS_NEEDED, unlocked: goodDays >= GOOD_DAYS_NEEDED, week };
}
