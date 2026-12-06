import type {
  SpawnContext,
  SpawnInstance,
  SpawnModifier,
  SpawnPoint,
  SpawnPool,
  SpawnProfile
} from '../../Types'
import { createSeededRandom } from './createSeededRandom.helper'
import { getApplicableSpawnModifiers } from './getApplicableSpawnModifiers.helper'
import { getSpawnCycleWindow } from './getSpawnCycleWindow.helper'
import { resolveSpawnSpecies } from './resolveSpawnSpecies.helper'

type CreateSpawnInstanceOptions = {
  spawnPoint: SpawnPoint
  profile: SpawnProfile
  pool: SpawnPool
  modifiers?: SpawnModifier[]
  context?: SpawnContext
  currentTime?: number
}

export function createSpawnInstance({
  spawnPoint,
  profile,
  pool,
  modifiers = [],
  context = {},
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
    throw new RangeError(
      'Spawn point coordinates must be valid latitude/longitude values.'
    )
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
    first.id < second.id ? -1 : first.id > second.id ? 1 : 0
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

  const applicableModifiers = getApplicableSpawnModifiers(
    orderedModifiers,
    context
  )
  const modifierVersions = Object.fromEntries(
    applicableModifiers.map((modifier) => [modifier.id, modifier.version])
  )
  const seed = JSON.stringify({
    spawnPointId: spawnPoint.id,
    cycleStartsAt: window.startsAt,
    profile: [profile.id, profile.version],
    pool: [pool.id, pool.version],
    modifiers: applicableModifiers.map((modifier) => [
      modifier.id,
      modifier.version
    ]),
    context: [
      context.habitatId ?? null,
      context.period ?? null,
      context.weatherId ?? null,
      context.seasonId ?? null,
      [...(context.eventIds ?? [])].sort(),
      context.nestId ?? null,
      context.nestSpeciesId ?? null,
      context.nestMigrationStartsAt ?? null
    ]
  })
  const speciesId = resolveSpawnSpecies(
    pool,
    applicableModifiers,
    createSeededRandom(seed),
    context
  )

  if (!speciesId) {
    return null
  }

  return {
    id: `${encodeURIComponent(spawnPoint.id)}:${window.startsAt}`,
    spawnPointId: spawnPoint.id,
    speciesId,
    latitude: spawnPoint.latitude,
    longitude: spawnPoint.longitude,
    spawnedAt: window.startsAt,
    expiresAt: window.expiresAt,
    source: 'natural',
    profileVersion: profile.version,
    poolVersion: pool.version,
    modifierVersions,
    context: {
      ...context,
      eventIds: context.eventIds ? [...context.eventIds] : undefined
    }
  }
}
