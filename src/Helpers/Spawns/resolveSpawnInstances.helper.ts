import { createSpawnInstance } from './CreateSpawnInstance.Helper'
import { getNestContextAtCoordinates } from './GetNestContextAtCoordinates.Helper'
import { getSpawnCycleWindow } from './GetSpawnCycleWindow.Helper'

import type {
  SpawnAreaFeatureCollection,
  SpawnContext,
  SpawnInstance,
  SpawnModifier,
  SpawnPoint,
  SpawnPool,
  SpawnProfile
} from '@/Types/Index'

type ResolveSpawnInstancesOptions = {
  spawnPoints: readonly SpawnPoint[]
  profiles: readonly SpawnProfile[]
  pools: readonly SpawnPool[]
  modifiers?: readonly SpawnModifier[]
  contextsBySpawnPoint?: Readonly<Record<string, SpawnContext>>
  nests?: SpawnAreaFeatureCollection
  nestPools?: readonly SpawnPool[]
  currentTime?: number
}

export function resolveSpawnInstances({
  spawnPoints,
  profiles,
  pools,
  modifiers = [],
  contextsBySpawnPoint = {},
  nests,
  nestPools = [],
  currentTime = Date.now()
}: ResolveSpawnInstancesOptions): SpawnInstance[] {
  const profileById = new Map<string, SpawnProfile>()
  const poolById = new Map<string, SpawnPool>()
  const spawnPointIds = new Set<string>()

  for (const profile of profiles) {
    if (!profile.id.trim() || profileById.has(profile.id)) {
      throw new Error('Spawn profiles must have unique, non-empty IDs.')
    }

    profileById.set(profile.id, profile)
  }

  for (const pool of pools) {
    if (!pool.id.trim() || poolById.has(pool.id)) {
      throw new Error('Spawn pools must have unique, non-empty IDs.')
    }

    poolById.set(pool.id, pool)
  }

  return spawnPoints.flatMap((spawnPoint) => {
    if (!spawnPoint.id.trim() || spawnPointIds.has(spawnPoint.id)) {
      throw new Error('Spawn points must have unique, non-empty IDs.')
    }

    spawnPointIds.add(spawnPoint.id)

    if (!spawnPoint.enabled) {
      return []
    }

    const profile = profileById.get(spawnPoint.profileId)

    if (!profile) {
      throw new Error(`Spawn profile "${spawnPoint.profileId}" was not found.`)
    }

    const pool = poolById.get(profile.poolId)

    if (!pool) {
      throw new Error(`Spawn pool "${profile.poolId}" was not found.`)
    }

    const pointContext = contextsBySpawnPoint[spawnPoint.id] ?? {}
    const cycleWindow = getSpawnCycleWindow(spawnPoint, profile, currentTime)
    const nestContext =
      nests && cycleWindow
        ? getNestContextAtCoordinates({
            nests,
            nestPools,
            coordinates: spawnPoint,
            currentTime: cycleWindow.startsAt
          })
        : {}
    const context = {
      ...pointContext,
      ...nestContext,
      habitatId: pointContext.habitatId ?? spawnPoint.habitatId
    }
    const instance = createSpawnInstance({
      spawnPoint,
      profile,
      pool,
      modifiers: [...modifiers],
      context,
      currentTime
    })

    return instance ? [instance] : []
  })
}
