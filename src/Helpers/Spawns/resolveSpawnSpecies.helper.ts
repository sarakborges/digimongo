import type { SpawnModifier, SpawnPool } from '../../Types'
import { applySpawnModifiers } from './applySpawnModifiers.helper'
import { selectWeightedSpawnSpecies } from './selectWeightedSpawnSpecies.helper'

export function resolveSpawnSpecies(
  pool: SpawnPool,
  modifiers: readonly SpawnModifier[] = [],
  random: () => number = Math.random
): string | null {
  const candidates = applySpawnModifiers(pool.entries, modifiers)

  return selectWeightedSpawnSpecies(candidates, random)
}
