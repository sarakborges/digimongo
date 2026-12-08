import type {
  SpawnAreaFeatureCollection,
  SpawnAreaGeometry
} from '../../../Types'
import { isRecord } from './isRecord.helper'
import { requireArray } from './requireArray.helper'
import { requireRecord } from './requireRecord.helper'
import { requireString } from './requireString.helper'

export function parseSpawnAreaCollection(
  value: unknown,
  label: string
): SpawnAreaFeatureCollection {
  const collection = requireRecord(value, label)
  const features = requireArray(collection.features, `${label}.features`)

  if (collection.type !== 'FeatureCollection') {
    throw new Error(`Invalid spawn data: ${label} must be a FeatureCollection.`)
  }

  const areaIds = new Set<string>()
  const parsedFeatures = features.map((feature, index) => {
    const item = requireRecord(feature, `${label}.features[${index}]`)
    const properties = requireRecord(
      item.properties,
      `${label}.features[${index}].properties`
    )
    const geometry = requireRecord(
      item.geometry,
      `${label}.features[${index}].geometry`
    )
    const id = requireString(
      properties.id,
      `${label}.features[${index}].properties.id`
    )
    const geometryType = geometry.type
    const coordinates = geometry.coordinates

    if (
      item.type !== 'Feature' ||
      (geometryType !== 'Polygon' && geometryType !== 'MultiPolygon') ||
      !Array.isArray(coordinates)
    ) {
      throw new Error(`Invalid polygon feature in ${label} at index ${index}.`)
    }

    if (areaIds.has(id)) {
      throw new Error(`Duplicate feature ID "${id}" in ${label}.`)
    }

    areaIds.add(id)

    return {
      type: 'Feature' as const,
      properties: {
        id,
        ...(typeof properties.name === 'string'
          ? { name: properties.name }
          : {}),
        ...(typeof properties.habitatId === 'string'
          ? { habitatId: properties.habitatId }
          : {}),
        ...(typeof properties.sourceType === 'string'
          ? { sourceType: properties.sourceType }
          : {}),
        ...(typeof properties.sourceId === 'number'
          ? { sourceId: properties.sourceId }
          : {}),
        ...(typeof properties.migrationPoolId === 'string'
          ? { migrationPoolId: properties.migrationPoolId }
          : {}),
        ...(isRecord(properties.tags)
          ? { tags: properties.tags as Record<string, string> }
          : {})
      },
      geometry: {
        type: geometryType,
        coordinates
      } as unknown as SpawnAreaGeometry
    }
  })

  return { type: 'FeatureCollection', features: parsedFeatures }
}

