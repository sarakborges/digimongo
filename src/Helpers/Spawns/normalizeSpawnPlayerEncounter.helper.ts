import type { SpawnPlayerEncounter } from '../../Types'
import { isDigimonIVs } from '../Systems/Collection/isDigimonIVs.helper'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function getAttackId(value: unknown, legacyAttack: unknown): string | null {
  if (typeof value === 'string') {
    return value
  }

  if (isRecord(legacyAttack) && typeof legacyAttack.id === 'string') {
    return legacyAttack.id
  }

  return null
}

export function normalizeSpawnPlayerEncounter(
  value: unknown
): SpawnPlayerEncounter | null {
  if (
    !isRecord(value) ||
    !isRecord(value.encounter) ||
    typeof value.expiresAt !== 'number' ||
    !Number.isFinite(value.expiresAt) ||
    value.expiresAt <= 0
  ) {
    return null
  }

  const encounter = value.encounter
  const fastAttackId = getAttackId(encounter.fastAttackId, encounter.fastAttack)
  const chargedAttackId = getAttackId(
    encounter.chargedAttackId,
    encounter.chargedAttack
  )

  if (
    typeof encounter.id !== 'string' ||
    typeof encounter.speciesId !== 'string' ||
    typeof encounter.name !== 'string' ||
    typeof encounter.level !== 'number' ||
    !Number.isFinite(encounter.level) ||
    !isDigimonIVs(encounter.ivs) ||
    typeof encounter.latitude !== 'number' ||
    !Number.isFinite(encounter.latitude) ||
    typeof encounter.longitude !== 'number' ||
    !Number.isFinite(encounter.longitude) ||
    !fastAttackId ||
    !chargedAttackId
  ) {
    return null
  }

  const normalizedEncounter: SpawnPlayerEncounter['encounter'] = {
    id: encounter.id,
    speciesId: encounter.speciesId,
    name: encounter.name,
    level: encounter.level,
    ivs: encounter.ivs,
    latitude: encounter.latitude,
    longitude: encounter.longitude,
    fastAttackId,
    chargedAttackId,
    ...(typeof encounter.city === 'string' ? { city: encounter.city } : {})
  }

  return {
    encounter: normalizedEncounter,
    expiresAt: value.expiresAt
  }
}
