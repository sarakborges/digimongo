import type { Coordinates } from '../../Types'
import {
  ACCESS_POINTS_API_BASE_URL
} from '../../Constants/AccessPoints.constants'
import { SPAWN_RADIUS_METERS } from '../../Constants/Game.constants'
import { getAccessPointCellIds, loadAccessPointCells } from '../AccessPoints'
import { getDistanceInMeters } from '../Geo'
import { normalizePointCoordinates } from './normalizePointCoordinates.helper'
import type { GeoJSONSource } from 'maplibre-gl'
import type { RemotePointOfInterestMapState } from './RemotePointOfInterestMap.type'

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
        longitude: point.longitude,
        accuracy: center.accuracy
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
