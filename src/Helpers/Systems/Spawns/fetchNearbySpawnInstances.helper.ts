import type { Coordinates, SpawnInstance } from '../../../Types'
import {
  getPlayerCloudAccessToken,
  getPlayerCloudApiBaseUrl
} from '../PlayerCloud/playerCloudStore.helper'

import { SPAWN_PRELOAD_RADIUS_METERS } from '../../../Constants/Game.constants'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isGameplayEncounter(value: unknown): boolean {
  if (!isRecord(value) || !isRecord(value.ivs)) return false

  return (
    Number.isFinite(value.level) &&
    Number.isFinite(value.ivs.attack) &&
    Number.isFinite(value.ivs.defense) &&
    Number.isFinite(value.ivs.stamina) &&
    isRecord(value.fastAttack) &&
    typeof value.fastAttack.id === 'string' &&
    value.fastAttack.type === 'fast' &&
    isRecord(value.chargedAttack) &&
    typeof value.chargedAttack.id === 'string' &&
    value.chargedAttack.type === 'charged'
  )
}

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
    isRecord(instance.context) &&
    isGameplayEncounter(instance.encounter)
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

  const token = getPlayerCloudAccessToken()

  if (!token) {
    throw new Error('A sessão autenticada do jogador não foi encontrada.')
  }

  const query = new URLSearchParams({
    latitude: String(position.latitude),
    longitude: String(position.longitude),
    radiusMeters: String(SPAWN_PRELOAD_RADIUS_METERS)
  })
  const response = await fetch(`${baseUrl}/api/spawns/nearby?${query}`, {
    signal,
    headers: { Authorization: 'Bearer ' + token }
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
