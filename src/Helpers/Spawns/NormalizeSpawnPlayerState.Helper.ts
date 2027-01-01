import { normalizeSpawnPlayerEncounter } from './NormalizeSpawnPlayerEncounter.Helper'

import type { SpawnPlayerState } from '@/Types/Index'

import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

export function normalizeSpawnPlayerState(value: unknown): SpawnPlayerState {
  if (!isRecord(value)) {
    return { encounters: {}, dismissed: {} }
  }

  const encounters = isRecord(value.encounters)
    ? Object.fromEntries(
        Object.entries(value.encounters).flatMap(([spawnId, encounter]) => {
          const normalized = normalizeSpawnPlayerEncounter(encounter)

          return spawnId.trim() && normalized ? [[spawnId, normalized]] : []
        })
      )
    : {}
  const dismissed: Record<string, number> = {}

  if (isRecord(value.dismissed)) {
    Object.entries(value.dismissed).forEach(([spawnId, expiresAt]) => {
      if (
        spawnId.trim().length > 0 &&
        typeof expiresAt === 'number' &&
        Number.isSafeInteger(expiresAt) &&
        expiresAt > 0
      ) {
        dismissed[spawnId] = expiresAt
      }
    })
  }

  return { encounters, dismissed }
}
