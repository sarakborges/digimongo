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

    void updatePlayerCloudSection('collection', storedCollection).catch(
      (error) => {
        console.error('Could not synchronize player collection.', error)
      }
    )

    return true
  } catch {
    return false
  }
}
