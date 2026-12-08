import type { SpawnPoint } from '../../../Types'
import { requireArray } from './requireArray.helper'
import { requireRecord } from './requireRecord.helper'
import { requireString } from './requireString.helper'

export function parseSpawnPoints(value: unknown): SpawnPoint[] {
  const collection = requireRecord(value, 'spawn-points')
  const features = requireArray(collection.features, 'spawn-points.features')

  if (collection.type !== 'FeatureCollection') {
    throw new Error(
      'Invalid spawn data: spawn-points must be a FeatureCollection.'
    )
  }

  const pointIds = new Set<string>()

  return features.map((feature, index) => {
    const item = requireRecord(feature, `spawn-points.features[${index}]`)
    const properties = requireRecord(
      item.properties,
      `spawn-points.features[${index}].properties`
    )
    const geometry = requireRecord(
      item.geometry,
      `spawn-points.features[${index}].geometry`
    )
    const coordinates = requireArray(
      geometry.coordinates,
      `spawn-points.features[${index}].geometry.coordinates`
    )
    const [longitude, latitude] = coordinates

    if (
      item.type !== 'Feature' ||
      geometry.type !== 'Point' ||
      coordinates.length !== 2 ||
      typeof longitude !== 'number' ||
      !Number.isFinite(longitude) ||
      longitude < -180 ||
      longitude > 180 ||
      typeof latitude !== 'number' ||
      !Number.isFinite(latitude) ||
      latitude < -90 ||
      latitude > 90
    ) {
      throw new Error(`Invalid spawn point feature at index ${index}.`)
    }

    const id = requireString(
      properties.id,
      `spawn-points.features[${index}].properties.id`
    )
    const profileId = requireString(
      properties.profileId,
      `spawn-points.features[${index}].properties.profileId`
    )
    const scheduleOffsetSeconds = properties.scheduleOffsetSeconds

    if (pointIds.has(id)) {
      throw new Error(`Duplicate spawn point ID: "${id}".`)
    }

    pointIds.add(id)

    if (
      typeof scheduleOffsetSeconds !== 'number' ||
      !Number.isFinite(scheduleOffsetSeconds) ||
      scheduleOffsetSeconds < 0
    ) {
      throw new Error(`Spawn point "${id}" has an invalid schedule offset.`)
    }

    if (typeof properties.enabled !== 'boolean') {
      throw new Error(`Spawn point "${id}" must define enabled as a boolean.`)
    }

    if (
      properties.habitatId !== undefined &&
      typeof properties.habitatId !== 'string'
    ) {
      throw new Error(`Spawn point "${id}" has an invalid habitatId.`)
    }

    return {
      id,
      latitude,
      longitude,
      profileId,
      scheduleOffsetSeconds,
      enabled: properties.enabled,
      ...(typeof properties.habitatId === 'string'
        ? { habitatId: properties.habitatId }
        : {})
    }
  })
}

