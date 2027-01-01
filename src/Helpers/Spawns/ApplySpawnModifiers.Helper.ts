import type { SpawnModifier, SpawnPoolEntry } from '@/Types/Index'

export function applySpawnModifiers(
  entries: readonly SpawnPoolEntry[],
  modifiers: readonly SpawnModifier[]
): SpawnPoolEntry[] {
  const excludedSpeciesIds = new Set<string>()
  const speciesIds = new Set<string>()
  const modifierIds = new Set<string>()

  for (const modifier of modifiers) {
    if (!modifier.id.trim() || modifierIds.has(modifier.id)) {
      throw new Error('Spawn modifiers must have unique, non-empty IDs.')
    }

    if (!Number.isInteger(modifier.version) || modifier.version < 1) {
      throw new RangeError('Spawn modifier versions must be positive integers.')
    }

    modifierIds.add(modifier.id)

    for (const [speciesId, multiplier] of Object.entries(
      modifier.speciesWeightMultipliers
    )) {
      if (!speciesId.trim()) {
        throw new Error('Spawn modifier species IDs must not be empty.')
      }

      if (!Number.isFinite(multiplier) || multiplier < 0) {
        throw new RangeError(
          'Spawn modifier multipliers must be finite and non-negative.'
        )
      }
    }

    for (const speciesId of modifier.excludedSpeciesIds ?? []) {
      if (!speciesId.trim()) {
        throw new Error('Excluded spawn species IDs must not be empty.')
      }

      excludedSpeciesIds.add(speciesId)
    }
  }

  return entries.flatMap((entry) => {
    if (!entry.speciesId.trim() || speciesIds.has(entry.speciesId)) {
      throw new Error('Spawn pool species IDs must be unique and non-empty.')
    }

    speciesIds.add(entry.speciesId)

    if (!Number.isFinite(entry.weight) || entry.weight < 0) {
      throw new RangeError(
        'Spawn pool weights must be finite and non-negative.'
      )
    }

    if (entry.weight === 0 || excludedSpeciesIds.has(entry.speciesId)) {
      return []
    }

    const weight = modifiers.reduce((currentWeight, modifier) => {
      const multiplier = modifier.speciesWeightMultipliers[entry.speciesId]

      return multiplier === undefined
        ? currentWeight
        : currentWeight * multiplier
    }, entry.weight)

    if (!Number.isFinite(weight)) {
      throw new RangeError('The modified spawn weight must be finite.')
    }

    return weight > 0 ? [{ speciesId: entry.speciesId, weight }] : []
  })
}
