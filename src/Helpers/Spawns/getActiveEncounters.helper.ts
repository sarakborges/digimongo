import type { DigimonEncounter, SpawnPlayerState } from '../../Types'
import { getDigimonAttacks, normalizeDigimonAttackId } from '../Digimon'

import { DIGIMON_SPECIES } from '../../Constants/Digimon.constants'

export function getActiveEncounters(
  state: SpawnPlayerState,
  currentTime: number
): DigimonEncounter[] {
  return Object.entries(state.encounters).flatMap(([id, saved]) => {
    if (
      saved.expiresAt <= currentTime ||
      (state.dismissed[id] ?? 0) > currentTime
    ) {
      return []
    }

    const { fastAttackId, chargedAttackId, ...encounter } = saved.encounter
    const species = DIGIMON_SPECIES[encounter.speciesId]

    if (!species) {
      return []
    }

    const speciesAttacks = getDigimonAttacks(species.attackIds)
    const normalizedFastAttackId = normalizeDigimonAttackId(
      fastAttackId,
      'fast'
    )
    const normalizedChargedAttackId = normalizeDigimonAttackId(
      chargedAttackId,
      'charged'
    )
    const fastAttack = speciesAttacks.find(
      (attack) =>
        attack.id === normalizedFastAttackId && attack.type === 'fast'
    )
    const chargedAttack = speciesAttacks.find(
      (attack) =>
        attack.id === normalizedChargedAttackId && attack.type === 'charged'
    )

    if (!fastAttack || !chargedAttack) {
      return []
    }

    return [{ ...encounter, fastAttack, chargedAttack }]
  })
}
