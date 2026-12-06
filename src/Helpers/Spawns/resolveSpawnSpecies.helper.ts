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
  const candidates = applySpawnModifiers(pool.entries, applicableModifiers)

  return selectWeightedSpawnSpecies(candidates, random)
}
