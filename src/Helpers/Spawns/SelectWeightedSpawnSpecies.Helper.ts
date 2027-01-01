import type { SpawnPoolEntry } from '@/Types/Index'

export function selectWeightedSpawnSpecies(
  entries: readonly SpawnPoolEntry[],
  random: () => number = Math.random
): string | null {
  const speciesIds = new Set<string>()
  const candidates = entries.filter((entry) => {
    if (!entry.speciesId.trim()) {
      throw new Error('Spawn pool entries must include a species ID.')
    }

    if (speciesIds.has(entry.speciesId)) {
      throw new Error('Spawn pool species IDs must be unique.')
    }

    speciesIds.add(entry.speciesId)

    if (!Number.isFinite(entry.weight) || entry.weight < 0) {
      throw new RangeError(
        'Spawn pool weights must be finite and non-negative.'
      )
    }

    return entry.weight > 0
  })

  const totalWeight = candidates.reduce(
    (total, candidate) => total + candidate.weight,
    0
  )

  if (candidates.length === 0) {
    return null
  }

  if (!Number.isFinite(totalWeight)) {
    throw new RangeError('The total spawn pool weight must be finite.')
  }

  const randomValue = random()

  if (!Number.isFinite(randomValue) || randomValue < 0 || randomValue >= 1) {
    throw new RangeError('The random source must return a value in [0, 1).')
  }

  const targetWeight = randomValue * totalWeight
  let accumulatedWeight = 0

  for (const candidate of candidates) {
    accumulatedWeight += candidate.weight

    if (targetWeight < accumulatedWeight) {
      return candidate.speciesId
    }
  }

  return candidates[candidates.length - 1].speciesId
}
