import { create } from 'zustand'

import { getPersistentDisplayFormat } from '@/Helpers/Systems/DisplayPreferences/GetPersistentDisplayFormat.Helper'
import type { DigitalEncyclopediaSortMethod } from '@/Types'
import type { DigitalEncyclopediaStoreState } from '@/stores/DigitalEncyclopediaStore.type'

const DISPLAY_FORMAT_STORAGE_KEY = 'digimongo.encyclopedia.display-format'

const initialState = {
  selectedSpeciesId: null as string | null,
  sortMethod: 'name' as DigitalEncyclopediaSortMethod,
  viewFormat: getPersistentDisplayFormat(DISPLAY_FORMAT_STORAGE_KEY)
}

export const useDigitalEncyclopediaStore =
  create<DigitalEncyclopediaStoreState>((set) => ({
    ...initialState,
    selectSpecies: (speciesId) => set({ selectedSpeciesId: speciesId }),
    setSortMethod: (sortMethod) => set({ sortMethod }),
    setViewFormat: (viewFormat) => {
      try {
        window.localStorage.setItem(DISPLAY_FORMAT_STORAGE_KEY, viewFormat)
      } catch {
        // Keep the in-memory preference when browser storage is unavailable.
      }

      set({ viewFormat })
    },
    reset: () =>
      set((state) => ({
        ...initialState,
        viewFormat: state.viewFormat
      }))
  }))
