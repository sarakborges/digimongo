import { applySpawnModifiers } from './ApplySpawnModifiers.Helper'
import { getApplicableSpawnModifiers } from './GetApplicableSpawnModifiers.Helper'
import { selectWeightedSpawnSpecies } from './SelectWeightedSpawnSpecies.Helper'

import type { SpawnContext, SpawnModifier, SpawnPool } from '@/Types/Index'

const NEST_RESIDENT_SPAWN_CHANCE = 0.25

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

  if (!context.nestSpeciesId) {
    return selectWeightedSpawnSpecies(candidates, random)
  }

  const naturalCandidates = candidates.filter(
    (entry) => entry.speciesId !== context.nestSpeciesId
  )

  if (naturalCandidates.length === 0) {
    return context.nestSpeciesId
  }

  const nestRoll = random()

  if (!Number.isFinite(nestRoll) || nestRoll < 0 || nestRoll >= 1) {
    throw new RangeError('The random source must return a value in [0, 1).')
  }

  if (nestRoll < NEST_RESIDENT_SPAWN_CHANCE) {
    return context.nestSpeciesId
  }

  return selectWeightedSpawnSpecies(naturalCandidates, random)
}
