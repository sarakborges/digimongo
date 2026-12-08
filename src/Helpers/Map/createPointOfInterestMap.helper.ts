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

    if (visiblePointIds === lastVisib...[truncated]