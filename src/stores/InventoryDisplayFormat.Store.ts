import { create } from 'zustand'

import { getPersistentDisplayFormat } from '@/Helpers/Systems/DisplayPreferences/GetPersistentDisplayFormat.Helper'
import type { InventoryDisplayFormatStoreState } from '@/stores/InventoryDisplayFormatStore.Type'

const STORAGE_KEY = 'digimongo.items.display-format'

export const useInventoryDisplayFormatStore =
  create<InventoryDisplayFormatStoreState>((set) => ({
    displayFormat: getPersistentDisplayFormat(STORAGE_KEY),
    setDisplayFormat: (displayFormat) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, displayFormat)
      } catch {
        // Keep the in-memory preference when browser storage is unavailable.
      }

      set({ displayFormat })
    }
  }))
