import { create } from 'zustand'

import type { DigitalEncyclopediaStoreState } from '@/stores/DigitalEncyclopediaStore.type'

const initialState = {
  selectedSpeciesId: null as string | null
}

export const useDigitalEncyclopediaStore =
  create<DigitalEncyclopediaStoreState>((set) => ({
    ...initialState,
    selectSpecies: (speciesId) => set({ selectedSpeciesId: speciesId }),
    reset: () => set(initialState)
  }))
