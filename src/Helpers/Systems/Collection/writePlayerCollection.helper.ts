import type { CapturedDigimon } from '../../../Types'

import { PLAYER_COLLECTION_STORAGE_KEY } from '../../../Constants/Collection.constants'

export function writePlayerCollection(
  collection: CapturedDigimon[]
): boolean {
  if (typeof window === 'undefined') {
    return false
  }

  try {
    window.localStorage.setItem(
      PLAYER_COLLECTION_STORAGE_KEY,
      JSON.stringify(collection)
    )

    return true
  } catch {
    return false
  }
}
