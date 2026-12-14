import type { WorldSnapshot } from '../../../Types/WorldSnapshot.type'
import { parseWorldSpawnSnapshot } from './parseWorldSpawnSnapshot.helper'

type RecordValue = Record<string, unknown>

function isRecord(value: unknown): value is RecordValue {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isPointCollection(value: unknown): value is {
  type: 'FeatureCollection'
  features: RecordValue[]
} {
  return (
    isRecord(value) &&
    value.type === 'FeatureCollection' &&
    Array.isArray(value.features) &&
    value.features.every(
      (feature) =>
        isRecord(feature) &&
        feature.type === 'Feature' &&
        isRecord(feature.geometry) &&
        feature.geometry.type === 'Point' &&
        Array.isArray(feature.geometry.coordinates) &&
        feature.geometry.coordinates.length >= 2 &&
        typeof feature.geometry.coordinates[0] === 'number' &&
        Number.isFinite(feature.geometry.coordinates[0]) &&
        typeof feature.geometry.coordinates[1] === 'number' &&
        Number.isFinite(feature.geometry.coordinates[1]) &&
        isRecord(feature.properties)
    )
  )
}

export function parseWorldSnapshot(value: unknown): WorldSnapshot | null {
  if (
    !isRecord(value) ||
    !isPointCollection(value.accessPoints) ||
    !isPointCollection(value.dungeons) ||
    !Array.isArray(value.spawns)
  ) {
    return null
  }

  const hasValidAccessPoints = value.accessPoints.features.every(
    (feature) =>
      isRecord(feature.properties) &&
      typeof feature.properties.id === 'string'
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
