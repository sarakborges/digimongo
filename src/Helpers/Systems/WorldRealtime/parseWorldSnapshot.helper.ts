import type { WorldSnapshot } from '../../../Types/WorldSnapshot.type'

import { isRecord } from '../../Validation/isRecord.helper'
import { parseWorldSpawnSnapshot } from './parseWorldSpawnSnapshot.helper'
import { isWorldPointFeatureCollection } from './isWorldPointFeatureCollection.helper'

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
