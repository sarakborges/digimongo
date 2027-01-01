import { isSpawnEncounter } from './IsSpawnEncounter.Helper'

import type { SpawnInstance } from '@/Types/Index'

import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

export function isSpawnInstance(value: unknown): value is SpawnInstance {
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
