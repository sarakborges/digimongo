import type { Coordinates } from '../../Types'
import { normalizePointCoordinates } from './normalizePointCoordinates.helper'
import { updateMapPointCollection } from './updateMapPointCollection.helper'
import type {
  MapPointCollection,
  MapPointCollectionState
} from './MapPointCollection.type'
import type { GeoJSONSource } from 'maplibre-gl'

export async function loadMapPointCollection(
  state: MapPointCollectionState,
  incomingCollection?: MapPointCollection
) {
  const source = state.map.getSource(state.sourceId) as
    | GeoJSONSource
    | undefined

  if (!source) {
    throw new Error(state.sourceUnavailableMessage)
  }

  const sourceData = incomingCollection ?? (await source.getData())

  if (sourceData.type !== 'FeatureCollection') return false

  state.collection = sourceData
  state.lastPosition = null
  state.lastVisibleIds = null
  state.indexedPoints = sourceData.features.flatMap((feature) => {
    if (!feature.geometry || feature.geometry.type !== 'Point') return []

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
  state.indexedPoints.sort((first, second) => first.latitude - second.latitude)

  await updateMapPointCollection(
    state,
    state.positionRef.current ?? state.initialPosition
  )
  return true
}
