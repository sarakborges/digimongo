import { isRecord } from '../../Validation/isRecord.helper'

export function isWorldPointFeatureCollection(
  value: unknown
): value is {
  type: 'FeatureCollection'
  features: Record<string, unknown>[]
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
