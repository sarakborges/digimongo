import { matchesSpawnModifierContext } from './MatchesSpawnModifierContext.Helper'

import type { SpawnContext, SpawnModifier } from '@/Types/Index'

export function getApplicableSpawnModifiers(
  modifiers: readonly SpawnModifier[],
  context: SpawnContext
): SpawnModifier[] {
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
    }

    const conditions = modifier.conditions

    for (const conditionId of [
      conditions?.habitatId,
      conditions?.weatherId,
      conditions?.seasonId,
      conditions?.nestSpeciesId
    ]) {
      if (conditionId !== undefined && !conditionId.trim()) {
        throw new Error('Spawn modifier context conditions must not be empty.')
      }
    }

    const conditionEventIds = new Set<string>()

    for (const eventId of conditions?.eventIds ?? []) {
      if (!eventId.trim() || conditionEventIds.has(eventId)) {
        throw new Error(
          'Spawn modifier event conditions must be unique and non-empty.'
        )
      }

      conditionEventIds.add(eventId)
    }
  }

  return modifiers
    .filter((modifier) => matchesSpawnModifierContext(modifier, context))
    .sort((first, second) =>
      first.id < second.id ? -1 : first.id > second.id ? 1 : 0
    )
}
