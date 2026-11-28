import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import { del, get, set } from 'idb-keyval';
import type { Craving, Grade, LogEntry, Meal, Product } from '../types';
import { seedProducts } from '../data/seed';
import { dateKey } from '../lib/dates';

// IndexedDB instead of localStorage: product photos would blow the 5 MB localStorage quota.
const idbStorage: StateStorage = {
  getItem: async (name) => (await get<string>(name)) ?? null,
  setItem: (name, value) => set(name, value),
  removeItem: (name) => del(name),
};

export type SortKey = 'grade' | 'protein' | 'sugar' | 'name';
export type Tab = 'library' | 'today' | 'add';

export interface Filters {
  query: string;
  meal: Meal | null;
  cravings: Craving[];
  maxGrade: Grade | null;
  favoritesOnly: boolean;
  /** false = everyday products, true = the treat shelf. */
  treats: boolean;
  sort: SortKey;
}

const defaultFilters: Filters = { query: '', meal: null, cravings: [], maxGrade: null, favoritesOnly: false, treats: false, sort: 'grade' };

interface State {
  products: Product[];
  log: LogEntry[];
  filters: Filters;
  tab: Tab;
  setTab: (tab: Tab) => void;
  setFilters: (patch: Partial<Filters>) => void;
  resetFilters: () => void;
  saveProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  toggleFavorite: (id: string) => void;
  logProduct: (productId: string, meal: Meal) => void;
  removeLog: (id: string) => void;
}

export const newId = () => crypto.randomUUID();

export const useStore = create<State>()(
  persist(
    (set) => ({
      products: seedProducts,
      log: [],
      filters: defaultFilters,
      tab: 'library',
      setTab: (tab) => set({ tab }),
      setFilters: (patch) => set((s) => ({ filters: { ...s.filters, ...patch } })),
      resetFilters: () => set((s) => ({ filters: { ...defaultFilters, treats: s.filters.treats, sort: s.filters.sort } })),
      saveProduct: (product) =>
        set((s) => ({
          products: s.products.some((p) => p.id === product.id)
            ? s.products.map((p) => (p.id === product.id ? product : p))
            : [product, ...s.products],
        })),
      deleteProduct: (id) => set((s) => ({ products: s.products.filter((p) => p.id !== id), log: s.log.filter((e) => e.productId !== id) })),
      toggleFavorite: (id) => set((s) => ({ products: s.products.map((p) => (p.id === id ? { ...p, favorite: !p.favorite } : p)) })),
      logProduct: (productId, meal) => set((s) => ({ log: [...s.log, { id: newId(), date: dateKey(), meal, productId }] })),
      removeLog: (id) => set((s) => ({ log: s.log.filter((e) => e.id !== id) })),
    }),
    {
      name: 'good-plate',
      version: 1,
      storage: createJSONStorage(() => idbStorage),
      partialize: ({ products, log }) => ({ products, log }),
    },
  ),
);
