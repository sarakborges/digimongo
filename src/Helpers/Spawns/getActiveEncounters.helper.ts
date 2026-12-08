import { DIGIMON_SPECIES } from '../../Constants/Digimon.constants'
import type { DigimonEncounter, SpawnPlayerState } from '../../Types'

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

    const {
      fastAttackId,
      chargedAttackId,
      ...encounter
    } = saved.encounter
    const species = DIGIMON_SPECIES[encounter.speciesId]
    const fastAttack = species?.attacks.find(
      (attack) => attack.id === fastAttackId
    )
    const chargedAttack = species?.attacks.find(
      (attack) => attack.id === chargedAttackId
    )

    if (!fastAttack || !chargedAttack) {
      return []
    }

    return [{ ...encounter, fastAttack, chargedAttack }]
  })
}
