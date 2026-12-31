import { create } from 'zustand'

import type { WorldInteractionStoreState } from '@/stores/WorldInteractionStore.type'

const initialState = {
  selectedEncounter: null,
  selectedPointOfInterest: null,
  selectedDungeon: null
}

export const useWorldInteractionStore = create<WorldInteractionStoreState>(
  (set) => ({
    ...initialState,
    setSelectedEncounter: (selectedEncounter) => set({ selectedEncounter }),
    setSelectedPointOfInterest: (selectedPointOfInterest) =>
      set({ selectedPointOfInterest }),
    setSelectedDungeon: (selectedDungeon) => set({ selectedDungeon }),
    reset: () => set(initialState)
  })
)
