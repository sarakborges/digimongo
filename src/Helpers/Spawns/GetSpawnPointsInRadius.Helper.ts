import type { SpawnPoint } from '@/Types/Index'

import { getDistanceInMeters } from '@/Helpers/Geo/Index'

type SpawnCoordinates = Pick<SpawnPoint, 'latitude' | 'longitude'>

export function getSpawnPointsInRadius(
  spawnPoints: readonly SpawnPoint[],
  center: SpawnCoordinates,
  radiusMeters: number
): SpawnPoint[] {
  if (!Number.isFinite(radiusMeters) || radiusMeters < 0) {
    throw new RangeError('Spawn search radius must be finite and non-negative.')
  }

  if (
    !Number.isFinite(center.latitude) ||
    center.latitude < -90 ||
    center.latitude > 90 ||
    !Number.isFinite(center.longitude) ||
    center.longitude < -180 ||
    center.longitude > 180
  ) {
    throw new RangeError('Spawn search center must contain valid coordinates.')
  }

  return spawnPoints.filter((spawnPoint) => {
    if (!spawnPoint.enabled) {
      return false
    }

    if (
      !Number.isFinite(spawnPoint.latitude) ||
      spawnPoint.latitude < -90 ||
      spawnPoint.latitude > 90 ||
      !Number.isFinite(spawnPoint.longitude) ||
      spawnPoint.longitude < -180 ||
      spawnPoint.longitude > 180
    ) {
      throw new RangeError('Spawn points must contain valid coordinates.')
    }

    return getDistanceInMeters(center, spawnPoint) <= radiusMeters
  })
}
