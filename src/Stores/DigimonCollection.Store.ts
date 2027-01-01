import type { DigimonCollectionStoreState } from './DigimonCollectionStore.Type'
import { create } from 'zustand'

const initialState = {
  selectedDigimonId: null,
  visibleDigimonIds: [],
  displayFormat: 'table' as const
}

export const useDigimonCollectionStore = create<DigimonCollectionStoreState>(
  (set) => ({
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
    setDisplayFormat: (displayFormat) => set({ displayFormat }),
    navigateSelectedDigimon: (direction) =>
      set((state) => {
        const selectedIndex = state.visibleDigimonIds.indexOf(
          state.selectedDigimonId ?? ''
        )
        const nextDigimonId = state.visibleDigimonIds[selectedIndex + direction]

        return selectedIndex >= 0 && nextDigimonId
          ? { selectedDigimonId: nextDigimonId }
          : state
      }),
    reset: () =>
      set((state) => ({
        ...initialState,
        displayFormat: state.displayFormat
      }))
  })
)
