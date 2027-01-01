import { createSeededRandom } from './CreateSeededRandom.Helper'
import { createSpawnInstanceSeed } from './CreateSpawnInstanceSeed.Helper'
import { getApplicableSpawnModifiers } from './GetApplicableSpawnModifiers.Helper'
import { getSpawnCycleWindow } from './GetSpawnCycleWindow.Helper'
import { resolveSpawnSpecies } from './ResolveSpawnSpecies.Helper'
import { validateSpawnInstanceInputs } from './ValidateSpawnInstanceInputs.Helper'

import type {
  SpawnContext,
  SpawnInstance,
  SpawnModifier,
  SpawnPoint,
  SpawnPool,
  SpawnProfile
} from '@/Types/Index'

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
  const seed = createSpawnInstanceSeed({
    spawnPointId: spawnPoint.id,
    cycleStartsAt: window.startsAt,
    profile,
    pool,
    modifiers: applicableModifiers,
    context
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
