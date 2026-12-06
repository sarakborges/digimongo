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

  if (spawnPoint.profileId !== profile.id) {
    throw new Error('The spawn point and spawn profile IDs must match.')
  }

  if (profile.poolId !== pool.id) {
    throw new Error('The spawn profile and spawn pool IDs must match.')
  }

  const window = getSpawnCycleWindow(spawnPoint, profile, currentTime)

  if (!window) {
    return null
  }

  const modifierVersions = Object.fromEntries(
    modifiers.map((modifier) => [modifier.id, modifier.version])
  )
  const modifierSeed = modifiers
    .map((modifier) => `${modifier.id}@${modifier.version}`)
    .sort()
    .join('|')
  const seed = [
    spawnPoint.id,
    window.cycleIndex,
    profile.version,
    pool.id,
    pool.version,
    modifierSeed
  ].join(':')
  const speciesId = resolveSpawnSpecies(
    pool,
    modifiers,
    createSeededRandom(seed)
  )

  if (!speciesId) {
    return null
  }

  return {
    id: `${spawnPoint.id}:${window.cycleIndex}`,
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
