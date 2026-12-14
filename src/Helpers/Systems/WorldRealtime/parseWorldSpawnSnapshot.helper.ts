import type { SpawnInstance } from '../../../Types'

type RecordValue = Record<string, unknown>

function isRecord(value: unknown): value is RecordValue {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isSpawnEncounter(value: unknown): boolean {
  if (!isRecord(value) || !isRecord(value.ivs)) return false

  const { fastAttack, chargedAttack, level, ivs } = value

  return (
    typeof level === 'number' &&
    Number.isFinite(level) &&
    typeof ivs.attack === 'number' &&
    typeof ivs.defense === 'number' &&
    typeof ivs.stamina === 'number' &&
    isRecord(fastAttack) &&
    typeof fastAttack.id === 'string' &&
    fastAttack.type === 'fast' &&
    isRecord(chargedAttack) &&
    typeof chargedAttack.id === 'string' &&
    chargedAttack.type === 'charged'
  )
}

function isSpawnInstance(value: unknown): value is SpawnInstance {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.spawnPointId === 'string' &&
    typeof value.speciesId === 'string' &&
    typeof value.latitude === 'number' &&
    Number.isFinite(value.latitude) &&
    typeof value.longitude === 'number' &&
    Number.isFinite(value.longitude) &&
    typeof value.spawnedAt === 'number' &&
    typeof value.expiresAt === 'number' &&
    value.source === 'natural' &&
    isRecord(value.context) &&
    isRecord(value.modifierVersions) &&
    isSpawnEncounter(value.encounter)
  )
}

export function parseWorldSpawnSnapshot(value: unknown): SpawnInstance[] {
  return Array.isArray(value) ? value.filter(isSpawnInstance) : []
}
