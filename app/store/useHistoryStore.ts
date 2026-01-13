import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface HistoryEntry {
  path: string[];
  timestamp: number;
}

interface HistoryState {
  history: HistoryEntry[];
  addEntry: (path: string[]) => void;
  clearHistory: () => void;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      history: [],
      addEntry: (path) =>
        set((state) => ({
          history: [
            {
              path,
              timestamp: Date.now(),
            },
            ...state.history,
          ].slice(0, 20), // keep last 20
        })),
      clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'browsing-history',
    }
  )
);
