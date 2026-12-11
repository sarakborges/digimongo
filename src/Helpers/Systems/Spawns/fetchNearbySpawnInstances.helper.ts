import type { Coordinates, SpawnInstance } from '../../../Types'
import { getPlayerCloudApiBaseUrl } from '../PlayerCloud/playerCloudStore.helper'

import { SPAWN_PRELOAD_RADIUS_METERS } from '../../../Constants/Game.constants'

function isSpawnInstance(value: unknown): value is SpawnInstance {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false
  }

  const instance = value as Record<string, unknown>

  return (
    typeof instance.id === 'string' &&
    typeof instance.spawnPointId === 'string' &&
    typeof instance.speciesId === 'string' &&
    Number.isFinite(instance.latitude) &&
    Number.isFinite(instance.longitude) &&
    Number.isFinite(instance.spawnedAt) &&
    Number.isFinite(instance.expiresAt) &&
    instance.source === 'natural' &&
    typeof instance.context === 'object' &&
    instance.context !== null
  )
}

export async function fetchNearbySpawnInstances(
  position: Coordinates,
  signal: AbortSignal
): Promise<SpawnInstance[]> {
  const baseUrl = getPlayerCloudApiBaseUrl()

  if (!baseUrl) {
    throw new Error('VITE_ACCESS_POINTS_API_URL is not configured.')
  }

  const query = new URLSearchParams({
    latitude: String(position.latitude),
    longitude: String(position.longitude),
    radiusMeters: String(SPAWN_PRELOAD_RADIUS_METERS)
  })
  const response = await fetch(`${baseUrl}/api/spawns/nearby?${query}`, {
    signal
  })

  if (!response.ok) {
    throw new Error(`Nearby spawn request failed (HTTP ${response.status}).`)
  }

  const payload: unknown = await response.json()

  if (!Array.isArray(payload)) {
    throw new Error('Nearby spawn response is invalid.')
  }

  return payload.filter(isSpawnInstance)
}
