import { create } from 'zustand'

import type { DigitalEncyclopediaSortMethod } from '@/Types'
import type { DigitalEncyclopediaStoreState } from '@/stores/DigitalEncyclopediaStore.type'

const initialState = {
  selectedSpeciesId: null as string | null,
  sortMethod: 'name' as DigitalEncyclopediaSortMethod
}

export const useDigitalEncyclopediaStore =
  create<DigitalEncyclopediaStoreState>((set) => ({
    ...initialState,
    selectSpecies: (speciesId) => set({ selectedSpeciesId: speciesId }),
    setSortMethod: (sortMethod) => set({ sortMethod }),
    reset: () => set(initialState)
  }))
