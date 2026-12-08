import type { CapturedDigimon } from '../../../Types'
import { isCapturedDigimon } from './isCapturedDigimon.helper'
import { writePlayerCollection } from './writePlayerCollection.helper'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'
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
          fastAttack: storedFastAttack,
          chargedAttack: storedChargedAttack,
          city
        }) => {
          const speciesAttacks =
            DIGIMON_SPECIES[speciesId]?.attacks ?? []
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
            id,
            speciesId,
            name,
            ...(nickname === undefined ? {} : { nickname }),
            capturedAt,
            ...(level === undefined ? {} : { level }),
            ...(ivs === undefined ? {} : { ivs: { ...ivs } }),
            ...(fastAttack ? { fastAttack } : {}),
            ...(chargedAttack ? { chargedAttack } : {}),
            ...(city === undefined ? {} : { city })
          }
        }
      )

    const hasLegacyData = parsedCollection.some((digimon) => {
      if (typeof digimon !== 'object' || digimon === null) {
        return false
      }

      return (
        'cp' in digimon ||
        ('fastAttack' in digimon &&
          typeof digimon.fastAttack === 'object' &&
          digimon.fastAttack !== null) ||
        ('chargedAttack' in digimon &&
          typeof digimon.chargedAttack === 'object' &&
          digimon.chargedAttack !== null)
      )
    })

    if (hasLegacyData) {
      writePlayerCollection(collection)
    }

    return collection
  } catch {
    return []
  }
}
