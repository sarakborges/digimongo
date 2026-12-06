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

  if (nestRoll < 0.25) {
    return context.nestSpeciesId
  }

  return selectWeightedSpawnSpecies(naturalCandidates, random)
}
