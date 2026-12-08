import type { CapturedDigimon } from '../../../Types'

import { PLAYER_COLLECTION_STORAGE_KEY } from '../../../Constants/Collection.constants'

export function writePlayerCollection(collection: CapturedDigimon[]): boolean {
  if (typeof window === 'undefined') {
    return false
  }

  try {
    const storedCollection = collection.map(
      ({ fastAttack, chargedAttack, ...digimon }) => ({
        ...digimon,
        ...(fastAttack ? { fastAttack: fastAttack.id } : {}),
        ...(chargedAttack ? { chargedAttack: chargedAttack.id } : {})
      })
    )

    window.localStorage.setItem(
      PLAYER_COLLECTION_STORAGE_KEY,
      JSON.stringify(storedCollection)
    )

    return true
  } catch {
    return false
  }
}
