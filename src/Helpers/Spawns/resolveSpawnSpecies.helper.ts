import type { SpawnContext, SpawnModifier, SpawnPool } from '../../Types'
import { applySpawnModifiers } from './applySpawnModifiers.helper'
import { getApplicableSpawnModifiers } from './getApplicableSpawnModifiers.helper'
import { selectWeightedSpawnSpecies } from './selectWeightedSpawnSpecies.helper'

export function resolveSpawnSpecies(
  pool: SpawnPool,
  modifiers: readonly SpawnModifier[] = [],
  random: () => number = Math.random,
  context: SpawnContext = {}
): string | null {
  const applicableModifiers = getApplicableSpawnModifiers(modifiers, context)
  const orderedEntries = [...pool.entries].sort((first, second) =>
    first.speciesId < second.speciesId
      ? -1
      : first.speciesId > second.speciesId
        ? 1
        : 0
  )
  const candidates = applySpawnModifiers(orderedEntries, applicableModifiers)

  return selectWeightedSpawnSpecies(candidates, random)
}
