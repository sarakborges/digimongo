import { create } from 'zustand'

import type { DigimonCollectionStoreState } from '@/stores/DigimonCollectionStore.type'

const initialState = {
  selectedDigimonId: null,
  visibleDigimonIds: []
}

export const useDigimonCollectionStore =
  create<DigimonCollectionStoreState>((set) => ({
    ...initialState,
    selectDigimon: (selectedDigimonId) => set({ selectedDigimonId }),
    setVisibleDigimonIds: (visibleDigimonIds) =>
      set((state) =>
        state.visibleDigimonIds.length === visibleDigimonIds.length &&
        state.visibleDigimonIds.every(
          (id, index) => id === visibleDigimonIds[index]
        )
          ? state
          : { visibleDigimonIds }
      ),
    reset: () => set(initialState)
  }))
