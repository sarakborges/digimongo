import type { SpawnPlayerEncounter, SpawnPlayerState } from '../../../Types'
import { isDigimonIVs } from '../Collection/isDigimonIVs.helper'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isSpawnPlayerEncounter(
  value: unknown
): value is SpawnPlayerEncounter {
  if (!isRecord(value) || !isRecord(value.encounter)) return false

  const encounter = value.encounter

  return (
    typeof value.expiresAt === 'number' &&
    Number.isSafeInteger(value.expiresAt) &&
    value.expiresAt > 0 &&
    typeof encounter.id === 'string' &&
    encounter.id.trim().length > 0 &&
    typeof encounter.speciesId === 'string' &&
    encounter.speciesId.trim().length > 0 &&
    typeof encounter.name === 'string' &&
    typeof encounter.level === 'number' &&
    Number.isFinite(encounter.level) &&
    isDigimonIVs(encounter.ivs) &&
    typeof encounter.latitude === 'number' &&
    Number.isFinite(encounter.latitude) &&
    typeof encounter.longitude === 'number' &&
    Number.isFinite(encounter.longitude) &&
    typeof encounter.fastAttackId === 'string' &&
    encounter.fastAttackId.trim().length > 0 &&
    typeof encounter.chargedAttackId === 'string' &&
    encounter.chargedAttackId.trim().length > 0 &&
    (encounter.city === undefined || typeof encounter.city === 'string')
  )
}

export function isSpawnPlayerState(value: unknown): value is SpawnPlayerState {
  if (!isRecord(value) || !isRecord(value.encounters) || !isRecord(value.dismissed)) {
    return false
  }

  const validEncounters = Object.values(value.encounters).every(
    isSpawnPlayerEncounter
  )
  const validDismissed = Object.entries(value.dismissed).every(
    ([spawnId, dismissedAt]) =>
      spawnId.trim().length > 0 &&
      typeof dismissedAt === 'number' &&
      Number.isSafeInteger(dismissedAt) &&
      dismissedAt > 0
  )

  return validEncounters && validDismissed
}
