import type { Coordinates } from '../../Types'
import { getDistanceInMeters } from '../Geo'
import { findFirstPointAtLatitude } from './findFirstPointAtLatitude.helper'
import { normalizePointCoordinates } from './normalizePointCoordinates.helper'
import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl'

import { SPAWN_RADIUS_METERS } from '../../Constants/Game.constants'

type PointCollection = Extract<
  Awaited<ReturnType<GeoJSONSource['getData']>>,
  { type: 'FeatureCollection' }
>

type IndexedPoint = {
  feature: PointCollection['features'][number]
  latitude: number
  longitude: number
}

export function createPointOfInterestMap(
  map: MapLibreMap,
  initialPosition: Coordinates,
  positionRef: { current: Coordinates | null }
) {
  let collection: PointCollection | null = null
  let indexedPoints: IndexedPoint[] = []
  let lastPosition: Coordinates | null = null
  let lastVisibleIds: string | null = null

  const updateVisiblePointOfInterests = (center: Coordinates) => {
    if (!collection) {
      return Promise.resolve()
    }

    if (lastPosition && getDistanceInMeters(lastPosition, center) < 0.25) {
      return Promise.resolve()
    }

    const latitudeSearchRadius = SPAWN_RADIUS_METERS / 110000
    const firstIndex = findFirstPointAtLatitude(
      indexedPoints,
      center.latitude - latitudeSearchRadius
    )
    const afterLastIndex = findFirstPointAtLatitude(
      indexedPoints,
      center.latitude + latitudeSearchRadius
    )
    const visiblePoints = indexedPoints
      .slice(firstIndex, afterLastIndex)
      .filter(
        (point) =>
          getDistanceInMeters(center, {
            latitude: point.latitude,
            longitude: point.longitude
          }) <= SPAWN_RADIUS_METERS
      )
    const visibleIds = visiblePoints.map(({ feature }) =>
      String(feature.properties?.id ?? feature.id ?? '')
    )
    const visiblePointIds = visibleIds.join('|')

    lastPosition = center

    if (visiblePointIds === lastVisibleIds) {
      return Promise.resolve()
    }

    lastVisibleIds = visiblePointIds

    const source = map.getSource('pois') as GeoJSONSource | undefined

    if (!source) {
      return Promise.resolve()
    }

    return source.setData({
      ...collection,
      features: visiblePoints.map(({ feature, latitude, longitude }) => ({
        ...feature,
        properties: {
          ...(feature.properties ?? {}),
          originalCoordinates: JSON.stringify([longitude, latitude]),
          tags:
            typeof feature.properties?.tags === 'string'
              ? feature.properties.tags
              : JSON.stringify(feature.properties?.tags ?? {})
        }
      }))
    })
  }

  const load = async (incomingCollection?: PointCollection) => {
    const source = map.getSource('pois') as GeoJSONSource | undefined

    if (!source) {
      throw new Error('The POI map source is unavailable.')
    }

    const sourceData = incomingCollection ?? (await source.getData())

    if (sourceData.type !== 'FeatureCollection') {
      return false
    }

    collection = sourceData
    lastPosition = null
    lastVisibleIds = null
    indexedPoints = sourceData.features.flatMap((feature) => {
      if (!feature.geometry || feature.geometry.type !== 'Point') {
        return []
      }

      const coordinates =
        normalizePointCoordinates(feature.properties?.originalCoordinates) ??
        normalizePointCoordinates(feature.geometry.coordinates)

      if (!coordinates) {
        return []
      }

      return [
        {
          feature,
          longitude: coordinates[0],
          latitude: coordinates[1]
        }
      ]
    })
    indexedPoints.sort((first, second) => first.latitude - second.latitude)

    await updateVisiblePointOfInterests(positionRef.current ?? initialPosition)
    return true
  }

  return {
    load,
    updateVisiblePointOfInterests,
    getCollection: () => collection,
    shouldUpdate: (position: Coordinates) =>
      collection !== null &&
      (!lastPosition || getDistanceInMeters(lastPosition, position) >= 0.25),
    dispose: (): void => undefined
  }
}
