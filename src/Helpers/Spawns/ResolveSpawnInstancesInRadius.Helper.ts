import { getSpawnPointsInRadius } from './GetSpawnPointsInRadius.Helper'
import { resolveSpawnInstances } from './ResolveSpawnInstances.Helper'

import type {
  SpawnAreaFeatureCollection,
  SpawnContext,
  SpawnInstance,
  SpawnModifier,
  SpawnPoint,
  SpawnPool,
  SpawnProfile
} from '@/Types/Index'

type ResolveSpawnInstancesInRadiusOptions = {
  spawnPoints: readonly SpawnPoint[]
  center: Pick<SpawnPoint, 'latitude' | 'longitude'>
  radiusMeters: number
  profiles: readonly SpawnProfile[]
  pools: readonly SpawnPool[]
  modifiers?: readonly SpawnModifier[]
  contextsBySpawnPoint?: Readonly<Record<string, SpawnContext>>
  nests?: SpawnAreaFeatureCollection
  nestPools?: readonly SpawnPool[]
  currentTime?: number
}

export function resolveSpawnInstancesInRadius({
  spawnPoints,
  center,
  radiusMeters,
  profiles,
  pools,
  modifiers,
  contextsBySpawnPoint,
  nests,
  nestPools,
  currentTime
}: ResolveSpawnInstancesInRadiusOptions): SpawnInstance[] {
  const nearbySpawnPoints = getSpawnPointsInRadius(
    spawnPoints,
    center,
    radiusMeters
  )

  return resolveSpawnInstances({
    spawnPoints: nearbySpawnPoints,
    profiles,
    pools,
    modifiers,
    contextsBySpawnPoint,
    nests,
    nestPools,
    currentTime
  })
}
