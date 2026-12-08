import type { CapturedDigimon } from '../../../Types'

import { PLAYER_COLLECTION_STORAGE_KEY } from '../../../Constants/Collection.constants'
import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'

import { isCapturedDigimon } from './isCapturedDigimon.helper'
import { writePlayerCollection } from './writePlayerCollection.helper'

export function readPlayerCollection(): CapturedDigimon[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const storedCollection = window.localStorage.getItem(
      PLAYER_COLLECTION_STORAGE_KEY
    )

    if (!storedCollection) {
      return []
    }

    const parsedCollection: unknown = JSON.parse(storedCollection)

    if (!Array.isArray(parsedCollection)) {
      return []
    }

    const collection = parsedCollection
      .filter(isCapturedDigimon)
      .map((digimon) => {
        const {
          fastAttack: storedFastAttack,
          chargedAttack: storedChargedAttack,
          ...capturedDigimon
        } = digimon
        const speciesAttacks =
          DIGIMON_SPECIES[digimon.speciesId]?.attacks ?? []
        const fastAttackId =
          typeof storedFastAttack === 'string'
            ? storedFastAttack
            : storedFastAttack?.id
        const chargedAttackId =
          typeof storedChargedAttack === 'string'
            ? storedChargedAttack
            : storedChargedAttack?.id
        const fastAttack = speciesAttacks.find(
          (attack) => attack.id === fastAttackId && attack.type === 'fast'
        )
        const chargedAttack = speciesAttacks.find(
          (attack) =>
            attack.id === chargedAttackId && attack.type === 'charged'
        )

        return {
          ...capturedDigimon,
          ...(fastAttack ? { fastAttack } : {}),
          ...(chargedAttack ? { chargedAttack } : {})
        }
      })

    const hasStoredCp = parsedCollection.some(
      (digimon) =>
        typeof digimon === 'object' && digimon !== null && 'cp' in digimon
    )
    const hasLegacyAttackData = parsedCollection.some((digimon) => {
      if (typeof digimon !== 'object' || digimon === null) {
        return false
      }

      return (
        ('fastAttack' in digimon &&
          typeof digimon.fastAttack === 'object' &&
          digimon.fastAttack !== null) ||
        ('chargedAttack' in digimon &&
          typeof digimon.chargedAttack === 'object' &&
          digimon.chargedAttack !== null)
      )
    })

    if (hasStoredCp || hasLegacyAttackData) {
      writePlayerCollection(collection)
    }

    return collection
  } catch {
    return []
  }
}
