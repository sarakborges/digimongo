import type { CapturedDigimon } from '../../../Types'
import { isCapturedDigimon } from './isCapturedDigimon.helper'
import { writePlayerCollection } from './writePlayerCollection.helper'

import { PLAYER_COLLECTION_STORAGE_KEY } from '../../../Constants/Collection.constants'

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
      .map(
        ({
          id,
          speciesId,
          name,
          nickname,
          capturedAt,
          level,
          ivs,
          fastAttack,
          chargedAttack,
          city
        }) => ({
          id,
          speciesId,
          name,
          ...(nickname === undefined ? {} : { nickname }),
          capturedAt,
          ...(level === undefined ? {} : { level }),
          ...(ivs === undefined ? {} : { ivs: { ...ivs } }),
          ...(fastAttack === undefined
            ? {}
            : { fastAttack: { ...fastAttack } }),
          ...(chargedAttack === undefined
            ? {}
            : { chargedAttack: { ...chargedAttack } }),
          ...(city === undefined ? {} : { city })
        })
      )

    const hasStoredCp = parsedCollection.some(
      (digimon) =>
        typeof digimon === 'object' && digimon !== null && 'cp' in digimon
    )

    if (hasStoredCp) {
      writePlayerCollection(collection)
    }

    return collection
  } catch {
    return []
  }
}
