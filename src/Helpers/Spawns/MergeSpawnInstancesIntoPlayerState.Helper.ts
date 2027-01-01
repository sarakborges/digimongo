import { createSpawnEncounter } from './CreateSpawnEncounter.Helper'
import { createStoredSpawnEncounter } from './CreateStoredSpawnEncounter.Helper'
import { pruneSpawnPlayerState } from './PruneSpawnPlayerState.Helper'

import type { SpawnInstance, SpawnPlayerState } from '@/Types/Index'

export function mergeSpawnInstancesIntoPlayerState(
  state: SpawnPlayerState,
  instances: readonly SpawnInstance[],
  currentTime: number
): SpawnPlayerState {
  const nextState = pruneSpawnPlayerState(state, currentTime)
  const encounters = { ...nextState.encounters }
  let changed = nextState !== state

  instances.forEach((instance) => {
    if ((nextState.dismissed[instance.id] ?? 0) > currentTime) {
      return
    }

    const saved = encounters[instance.id]

    const encounterData = instance.encounter

    if (
      saved &&
      encounterData &&
      saved.expiresAt === instance.expiresAt &&
      saved.encounter.speciesId === instance.speciesId &&
      saved.encounter.level === encounterData.level &&
      saved.encounter.ivs.attack === encounterData.ivs.attack &&
      saved.encounter.ivs.defense === encounterData.ivs.defense &&
      saved.encounter.ivs.stamina === encounterData.ivs.stamina &&
      saved.encounter.fastAttackId === encounterData.fastAttack.id &&
      saved.encounter.chargedAttackId === encounterData.chargedAttack.id
    ) {
      return
    }

    const encounter = createSpawnEncounter(instance)

    if (encounter) {
      encounters[instance.id] = createStoredSpawnEncounter(
        encounter,
        instance.expiresAt
      )
      changed = true
    }
  })

  return changed ? { ...nextState, encounters } : state
}
