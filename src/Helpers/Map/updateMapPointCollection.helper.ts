import type { Coordinates } from '../../Types'
import { getDistanceInMeters } from '../Geo'
import { findFirstPointAtLatitude } from './findFirstPointAtLatitude.helper'
import type { GeoJSONSource } from 'maplibre-gl'
import type { MapPointCollectionState } from './MapPointCollection.type'

import { SPAWN_RADIUS_METERS } from '../../Constants/Game.constants'

export function updateMapPointCollection(
  state: MapPointCollectionState,
  center: Coordinates
) {
  const collection = state.collection
  if (!collection) return Promise.resolve()

  if (
    state.minimumUpdateDistanceMeters > 0 &&
    state.lastPosition &&
    getDistanceInMeters(state.lastPosition, center) <
      state.minimumUpdateDistanceMeters
  ) {
    return Promise.resolve()
  }

  const candidatePoints = state.useLatitudeIndex
    ? state.indexedPoints.slice(
        findFirstPointAtLatitude(
          state.indexedPoints,
          center.latitude - SPAWN_RADIUS_METERS / 110000
        ),
        findFirstPointAtLatitude(
          state.indexedPoints,
          center.latitude + SPAWN_RADIUS_METERS / 110000
        )
      )
    : state.indexedPoints
  const visiblePoints = candidatePoints.filter(
    (point) =>
      getDistanceInMeters(center, {
        latitude: point.latitude,
        longitude: point.longitude
      }) <= SPAWN_RADIUS_METERS
  )
  const visibleIds = visiblePoints
    .map(({ feature }) =>
      String(
        feature.properties?.[state.featureIdProperty] ?? feature.id ?? ''
      )
    )
    .join('|')

  state.lastPosition = center

  if (visibleIds === state.lastVisibleIds) return Promise.resolve()

  state.lastVisibleIds = visibleIds

  const source = state.map.getSource(state.sourceId) as
    | GeoJSONSource
    | undefined

  if (!source) return Promise.resolve()

  return source.setData({
    ...collection,
    features: visiblePoints.map(({ feature, latitude, longitude }) => ({
      ...feature,
      properties: {
        ...(feature.properties ?? {}),
        originalCoordinates: JSON.stringify([longitude, latitude]),
        ...(state.normalizeTags
          ? {
              tags:
                typeof feature.properties?.tags === 'string'
                  ? feature.properties.tags
                  : JSON.stringify(feature.properties?.tags ?? {})
            }
          : {})
      }
    }))
  })
}
