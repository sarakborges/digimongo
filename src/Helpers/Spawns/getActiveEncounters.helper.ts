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

    const species = DIGIMON_SPECIES[saved.encounter.speciesId]
    const fastAttack = species?.attacks.find(
      (attack) => attack.id === saved.encounter.fastAttackId
    )
    const chargedAttack = species?.attacks.find(
      (attack) => attack.id === saved.encounter.chargedAttackId
    )

    if (!fastAttack || !chargedAttack) {
      return []
    }

    const {
      fastAttackId: _fastAttackId,
      chargedAttackId: _chargedAttackId,
      ...encounter
    } = saved.encounter

    return [{ ...encounter, fastAttack, chargedAttack }]
  })
}
