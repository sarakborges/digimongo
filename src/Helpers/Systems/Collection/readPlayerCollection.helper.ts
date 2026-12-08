import type { CapturedDigimon, DigimonAttack } from '../../../Types'

import { PLAYER_COLLECTION_STORAGE_KEY } from '../../../Constants/Collection.constants'
import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'

import { isCapturedDigimon } from './isCapturedDigimon.helper'
import { writePlayerCollection } from './writePlayerCollection.helper'

type StoredAttackReference = DigimonAttack | string

function getAttackId(attack?: StoredAttackReference): string | undefined {
  return typeof attack === 'string' ? attack : attack?.id
}

function getSpeciesAttack(
  speciesId: string,
  attackId: string | undefined,
  type: DigimonAttack['type']
): DigimonAttack | undefined {
  return DIGIMON_SPECIES[speciesId]?.attacks.find(
    (attack) => attack.id === attackId && attack.type === type
  )
}

function hasLegacyStorageFields(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  return (
    'cp' in value ||
    ('fastAttack' in value &&
      value.fastAttack !== undefined &&
      typeof value.fastAttack !== 'string') ||
    ('chargedAttack' in value &&
      value.chargedAttack !== undefined &&
      typeof value.chargedAttack !== 'string')
  )
}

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
        } = digimon
        const fastAttack = getSpeciesAttack(
          speciesId,
          getAttackId(storedFastAttack),
          'fast'
        )
        const chargedAttack = getSpeciesAttack(
          speciesId,
          getAttackId(storedChargedAttack),
          'charged'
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
      })

    if (parsedCollection.some(hasLegacyStorageFields)) {
      writePlayerCollection(collection)
    }

    return collection
  } catch {
    return []
  }
}
