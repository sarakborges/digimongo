import { normalizePointCoordinates } from './NormalizePointCoordinates.Helper'
import type { RemotePointOfInterestMapState } from './RemotePointOfInterestMap.Type'
import type { GeoJSONSource } from 'maplibre-gl'

import type { Coordinates } from '@/Types/Index'

import { ACCESS_POINTS_API_BASE_URL } from '@/Constants/AccessPoints.Constants'
import { SPAWN_RADIUS_METERS } from '@/Constants/Game.Constants'

import {
  getAccessPointCellIds,
  loadAccessPointCells
} from '@/Helpers/AccessPoints/Index'
import { getDistanceInMeters } from '@/Helpers/Geo/Index'

export async function updateRemotePointOfInterestMap(
  state: RemotePointOfInterestMapState,
  center: Coordinates
) {
  const cellIds = getAccessPointCellIds(center)
  const canFetch = state.canFetchMissingCells()
  const revision = ++state.requestRevision

  state.lastPosition = center
  state.lastCellSignature = cellIds.join('|')

  let features

  try {
    features = await loadAccessPointCells(
      ACCESS_POINTS_API_BASE_URL,
      cellIds,
      canFetch
    )
    state.lastFailedAt = 0
  } catch (error) {
    state.lastFailedAt = Date.now()
    throw error
  }

  if (state.isDisposed || revision !== state.requestRevision) return

  state.collection = { type: 'FeatureCollection', features }
  state.indexedPoints = features.flatMap((feature) => {
    const coordinates =
      normalizePointCoordinates(feature.properties?.originalCoordinates) ??
      normalizePointCoordinates(feature.geometry.coordinates)

    if (!coordinates) return []

    return [
      {
        feature,
        longitude: coordinates[0],
        latitude: coordinates[1]
      }
    ]
  })

  const visiblePoints = state.indexedPoints.filter(
    (point) =>
      getDistanceInMeters(center, {
        latitude: point.latitude,
        longitude: point.longitude
      }) <= SPAWN_RADIUS_METERS
  )
  const source = state.map.getSource('pois') as GeoJSONSource | undefined

  if (!source) return

  await source.setData({
    type: 'FeatureCollection',
    features: visiblePoints.map(({ feature, latitude, longitude }) => ({
      ...feature,
      properties: {
        ...(feature.properties ?? {}),
        originalCoordinates: JSON.stringify([longitude, latitude]),
        tags: JSON.stringify(feature.properties?.tags ?? {})
      }
    }))
  })
}
