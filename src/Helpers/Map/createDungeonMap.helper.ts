import type { Coordinates } from '../../Types'
import { getDistanceInMeters } from '../Geo'
import { normalizePointCoordinates } from './normalizePointCoordinates.helper'
import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl'

import { ACCESS_POINT_VISIBILITY_REFRESH_METERS } from '../../Constants/AccessPoints.constants'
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

export function createDungeonMap(
  map: MapLibreMap,
  initialPosition: Coordinates,
  positionRef: { current: Coordinates | null }
) {
  let collection: PointCollection | null = null
  let indexedPoints: IndexedPoint[] = []
  let lastPosition: Coordinates | null = null
  let lastVisibleIds: string | null = null

  const updateVisibleDungeons = (center: Coordinates) => {
    if (!collection) {
      return Promise.resolve()
    }

    const visiblePoints = indexedPoints.filter(
      (point) =>
        getDistanceInMeters(center, {
          latitude: point.latitude,
          longitude: point.longitude
        }) <= SPAWN_RADIUS_METERS
    )
    const visibleIds = visiblePoints
      .map(({ feature }) =>
        String(feature.properties?.dungeonId ?? feature.id ?? '')
      )
      .join('|')

    lastPosition = center

    if (visibleIds === lastVisibleIds) {
      return Promise.resolve()
    }

    lastVisibleIds = visibleIds

    const source = map.getSource('dungeons') as GeoJSONSource | undefined

    if (!source) {
      return Promise.resolve()
    }

    return source.setData({
      ...collection,
      features: visiblePoints.map(({ feature, latitude, longitude }) => ({
        ...feature,
        properties: {
          ...(feature.properties ?? {}),
          originalCoordinates: JSON.stringify([longitude, latitude])
        }
      }))
    })
  }

  const load = async (incomingCollection?: PointCollection) => {
    const source = map.getSource('dungeons') as GeoJSONSource | undefined

    if (!source) {
      throw new Error('The dungeon map source is unavailable.')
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

    await updateVisibleDungeons(positionRef.current ?? initialPosition)
    return true
  }

  return {
    load,
    updateVisibleDungeons,
    shouldUpdate: (position: Coordinates) =>
      collection !== null &&
      (!lastPosition ||
        getDistanceInMeters(lastPosition, position) >=
          ACCESS_POINT_VISIBILITY_REFRESH_METERS),
    dispose: (): void => undefined
  }
}
