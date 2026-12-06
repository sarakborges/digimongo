import type {
  SpawnContext,
  SpawnInstance,
  SpawnModifier,
  SpawnPoint,
  SpawnPool,
  SpawnProfile
} from '../../Types'
import { getSpawnPointsInRadius } from './getSpawnPointsInRadius.helper'
import { resolveSpawnInstances } from './resolveSpawnInstances.helper'

type ResolveSpawnInstancesInRadiusOptions = {
  spawnPoints: readonly SpawnPoint[]
  center: Pick<SpawnPoint, 'latitude' | 'longitude'>
  radiusMeters: number
  profiles: readonly SpawnProfile[]
  pools: readonly SpawnPool[]
  modifiers?: readonly SpawnModifier[]
  contextsBySpawnPoint?: Readonly<Record<string, SpawnContext>>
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
    currentTime
  })
}
