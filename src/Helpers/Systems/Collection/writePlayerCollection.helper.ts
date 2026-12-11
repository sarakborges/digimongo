import type { CapturedDigimon } from '../../../Types'

import { updatePlayerCloudSection } from '../PlayerCloud/playerCloudStore.helper'

export function writePlayerCollection(collection: CapturedDigimon[]): boolean {
  try {
    const storedCollection = collection.map(
      ({ fastAttack, chargedAttack, ...digimon }) => ({
        ...digimon,
        ...(fastAttack ? { fastAttack: fastAttack.id } : {}),
        ...(chargedAttack ? { chargedAttack: chargedAttack.id } : {})
      })
    )

    updatePlayerCloudSection('collection', storedCollection)

    return true
  } catch {
    return false
  }
}
