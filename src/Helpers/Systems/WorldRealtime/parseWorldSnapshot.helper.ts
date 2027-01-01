import { isWorldPointFeatureCollection } from './IsWorldPointFeatureCollection.Helper'
import { parseWorldSpawnSnapshot } from './ParseWorldSpawnSnapshot.Helper'

import type { WorldSnapshot } from '@/Types/WorldSnapshot.Type'

import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

export function parseWorldSnapshot(value: unknown): WorldSnapshot | null {
  if (
    !isRecord(value) ||
    !isWorldPointFeatureCollection(value.accessPoints) ||
    !isWorldPointFeatureCollection(value.dungeons) ||
    !Array.isArray(value.spawns)
  ) {
    return null
  }

  const hasValidAccessPoints = value.accessPoints.features.every(
    (feature) =>
      isRecord(feature.properties) && typeof feature.properties.id === 'string'
  )
  const hasValidDungeons = value.dungeons.features.every(
    (feature) =>
      isRecord(feature.properties) &&
      typeof feature.properties.dungeonId === 'string' &&
      typeof feature.properties.poiId === 'string'
  )

  if (!hasValidAccessPoints || !hasValidDungeons) {
    return null
  }

  return {
    accessPoints:
      value.accessPoints as unknown as WorldSnapshot['accessPoints'],
    dungeons: value.dungeons as unknown as WorldSnapshot['dungeons'],
    spawns: parseWorldSpawnSnapshot(value.spawns)
  }
}
