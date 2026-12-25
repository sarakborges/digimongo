import type { CapturedDigimon } from '../../../Types'
import { getDigimonAttacks, normalizeDigimonAttackId } from '../../Digimon'
import { getPlayerCloudState } from '../PlayerCloud/playerCloudStore.helper'
import {
  type StoredCapturedDigimon,
  isCapturedDigimon
} from './isCapturedDigimon.helper'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'

export function readPlayerCollection(
  storedCollection: StoredCapturedDigimon[] | undefined = getPlayerCloudState()
    ?.collection
): CapturedDigimon[] {
  if (!storedCollection) {
    return []
  }

  try {
    const parsedCollection: unknown = storedCollection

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
          const species = DIGIMON_SPECIES[speciesId]
          const speciesAttacks = species
            ? getDigimonAttacks(species.attackIds)
            : []
          const storedFastAttackId =
            typeof storedFastAttack === 'string'
              ? storedFastAttack
              : storedFastAttack?.id
          const storedChargedAttackId =
            typeof storedChargedAttack === 'string'
              ? storedChargedAttack
              : storedChargedAttack?.id
          const fastAttackId = storedFastAttackId
            ? normalizeDigimonAttackId(storedFastAttackId, 'fast')
            : null
          const chargedAttackId = storedChargedAttackId
            ? normalizeDigimonAttackId(storedChargedAttackId, 'charged')
            : null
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

    return collection
  } catch {
    return []
  }
}
