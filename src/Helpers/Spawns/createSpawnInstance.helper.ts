import type {
  SpawnInstance,
  SpawnModifier,
  SpawnPoint,
  SpawnPool,
  SpawnProfile
} from '../../Types'
import { getSpawnCycleWindow } from './getSpawnCycleWindow.helper'
import { createSeededRandom } from './createSeededRandom.helper'
import { resolveSpawnSpecies } from './resolveSpawnSpecies.helper'

type CreateSpawnInstanceOptions = {
  spawnPoint: SpawnPoint
  profile: SpawnProfile
  pool: SpawnPool
  modifiers?: SpawnModifier[]
  currentTime?: number
}

export function createSpawnInstance({
  spawnPoint,
  profile,
  pool,
  modifiers = [],
  currentTime = Date.now()
}: CreateSpawnInstanceOptions): SpawnInstance | null {
  if (!spawnPoint.enabled) {
    return null
  }

  if (!spawnPoint.id.trim() || !profile.id.trim() || !pool.id.trim()) {
    throw new Error('Spawn points, profiles and pools must have IDs.')
  }

  if (
    !Number.isFinite(spawnPoint.latitude) ||
    spawnPoint.latitude < -90 ||
    spawnPoint.latitude > 90 ||
    !Number.isFinite(spawnPoint.longitude) ||
    spawnPoint.longitude < -180 ||
    spawnPoint.longitude > 180
  ) {
    throw new RangeError('Spawn point coordinates must be valid latitude/longitude values.')
  }

  if (spawnPoint.profileId !== profile.id) {
    throw new Error('The spawn point and spawn profile IDs must match.')
  }

  if (profile.poolId !== pool.id) {
    throw new Error('The spawn profile and spawn pool IDs must match.')
  }

  if (!Number.isInteger(profile.version) || profile.version < 1) {
    throw new RangeError('Spawn profile versions must be positive integers.')
  }

  if (!Number.isInteger(pool.version) || pool.version < 1) {
    throw new RangeError('Spawn pool versions must be positive integers.')
  }

  const orderedModifiers = [...modifiers].sort((first, second) =>
    first.id.localeCompare(second.id)
  )
  const modifierIds = new Set<string>()

  for (const modifier of orderedModifiers) {
    if (!modifier.id.trim() || modifierIds.has(modifier.id)) {
      throw new Error('Spawn modifiers must have unique, non-empty IDs.')
    }

    if (!Number.isInteger(modifier.version) || modifier.version < 1) {
      throw new RangeError('Spawn modifier versions must be positive integers.')
    }

    modifierIds.add(modifier.id)
  }

  const window = getSpawnCycleWindow(spawnPoint, profile, currentTime)

  if (!window) {
    return null
  }

  const modifierVersions = Object.fromEntries(
    orderedModifiers.map((modifier) => [modifier.id, modifier.version])
  )
  const modifierSeed = orderedModifiers
    .map((modifier) => `${modifier.id}@${modifier.version}`)
    .join('|')
  const seed = [
    spawnPoint.id,
    window.startsAt,
    profile.id,
    profile.version,
    pool.id,
    pool.version,
    modifierSeed
  ].join(':')
  const speciesId = resolveSpawnSpecies(
    pool,
    orderedModifiers,
    createSeededRandom(seed)
  )

  if (!speciesId) {
    return null
  }

  return {
    id: `${spawnPoint.id}:${window.startsAt}`,
    spawnPointId: spawnPoint.id,
    speciesId,
    latitude: spawnPoint.latitude,
    longitude: spawnPoint.longitude,
    spawnedAt: window.startsAt,
    expiresAt: window.expiresAt,
    source: 'natural',
    profileVersion: profile.version,
    poolVersion: pool.version,
    modifierVersions
  }
}
