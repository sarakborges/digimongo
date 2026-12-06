import type { SpawnModifier, SpawnPoolEntry } from '../../Types'

export function applySpawnModifiers(
  entries: readonly SpawnPoolEntry[],
  modifiers: readonly SpawnModifier[]
): SpawnPoolEntry[] {
  const excludedSpeciesIds = new Set(
    modifiers.flatMap((modifier) => modifier.excludedSpeciesIds ?? [])
  )

  return entries.flatMap((entry) => {
    if (!entry.speciesId.trim()) {
      throw new Error('Spawn pool entries must include a species ID.')
    }

    if (!Number.isFinite(entry.weight) || entry.weight < 0) {
      throw new RangeError('Spawn pool weights must be finite and non-negative.')
    }

    if (entry.weight === 0 || excludedSpeciesIds.has(entry.speciesId)) {
      return []
    }

    const weight = modifiers.reduce((currentWeight, modifier) => {
      const multiplier = modifier.speciesWeightMultipliers[entry.speciesId]

      if (multiplier === undefined) {
        return currentWeight
      }

      if (!Number.isFinite(multiplier) || multiplier < 0) {
        throw new RangeError(
          'Spawn modifier multipliers must be finite and non-negative.'
        )
      }

      return currentWeight * multiplier
    }, entry.weight)

    if (!Number.isFinite(weight)) {
      throw new RangeError('The modified spawn weight must be finite.')
    }

    return weight > 0 ? [{ speciesId: entry.speciesId, weight }] : []
  })
}
