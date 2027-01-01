import type { SpawnContext, SpawnModifier } from '@/Types/Index'

export function matchesSpawnModifierContext(
  modifier: SpawnModifier,
  context: SpawnContext
): boolean {
  const conditions = modifier.conditions

  if (!conditions) {
    return true
  }

  if (
    conditions.habitatId !== undefined &&
    conditions.habitatId !== context.habitatId
  ) {
    return false
  }

  if (conditions.period !== undefined && conditions.period !== context.period) {
    return false
  }

  if (
    conditions.weatherId !== undefined &&
    conditions.weatherId !== context.weatherId
  ) {
    return false
  }

  if (
    conditions.seasonId !== undefined &&
    conditions.seasonId !== context.seasonId
  ) {
    return false
  }

  if (
    conditions.nestSpeciesId !== undefined &&
    conditions.nestSpeciesId !== context.nestSpeciesId
  ) {
    return false
  }

  const activeEventIds = new Set(context.eventIds ?? [])

  return (conditions.eventIds ?? []).every((eventId) =>
    activeEventIds.has(eventId)
  )
}
