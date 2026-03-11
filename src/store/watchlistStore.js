import { create } from 'zustand'

const useWatchlistStore = create((set) => ({
  watchlistIds: [],
  setWatchlistIds: (ids) => set({ watchlistIds: ids }),
  toggleId: (id) => set((state) => ({
    watchlistIds: state.watchlistIds.includes(id)
      ? state.watchlistIds.filter((i) => i !== id)
      : [...state.watchlistIds, id],
  })),
}))

export default useWatchlistStore
