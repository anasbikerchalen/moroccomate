import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ShopCompareItem {
  id: string;
  city: string;
  name: string;
}

interface ShopCompareState {
  items: ShopCompareItem[];
  isModalOpen: boolean;
  toggleCompare: (item: ShopCompareItem) => void;
  addCompare: (item: ShopCompareItem) => void;
  removeCompare: (id: string) => void;
  clearCompare: () => void;
  isCompared: (id: string) => boolean;
  openCompareModal: () => void;
  closeCompareModal: () => void;
}

const normalizeCompareCity = (city: string | undefined): string =>
  String(city || 'marrakech')
    .trim()
    .toLowerCase();

export const useShopCompareStore = create<ShopCompareState>()(
  persist(
    (set, get) => ({
      items: [],
      isModalOpen: false,

      toggleCompare: (item) =>
        set((state) => {
          const exists = state.items.some((x) => x.id === item.id);
          if (exists) {
            return { items: state.items.filter((x) => x.id !== item.id) };
          }
          const normalized = {
            id: String(item.id),
            city: normalizeCompareCity(item.city),
            name: String(item.name || 'Shop'),
          };
          if (state.items.length >= 3) {
            return { items: [...state.items.slice(1), normalized] };
          }
          return { items: [...state.items, normalized] };
        }),

      addCompare: (item) =>
        set((state) => {
          if (state.items.some((x) => x.id === item.id)) return state;
          const normalized = {
            id: String(item.id),
            city: normalizeCompareCity(item.city),
            name: String(item.name || 'Shop'),
          };
          if (state.items.length >= 3) {
            return { items: [...state.items.slice(1), normalized] };
          }
          return { items: [...state.items, normalized] };
        }),

      removeCompare: (id) =>
        set((state) => ({
          items: state.items.filter((x) => x.id !== id),
        })),

      clearCompare: () => set({ items: [], isModalOpen: false }),

      isCompared: (id) => get().items.some((x) => x.id === id),

      openCompareModal: () => set({ isModalOpen: true }),

      closeCompareModal: () => set({ isModalOpen: false }),
    }),
    {
      name: 'morocco-shop-compare-storage',
      partialize: (state) => ({ items: state.items }),
    }
  )
);
