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
import { validateSpawnInstanceInputs } from './validateSpawnInstanceInputs.helper'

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

  const orderedModifiers = validateSpawnInstanceInputs({
    spawnPoint,
    profile,
    pool,
    modifiers
  })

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
