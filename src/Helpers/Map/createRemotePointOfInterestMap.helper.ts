import type { Coordinates } from '../../Types'
import {
  createAccessPointRepository,
  getAccessPointCellIds
} from '../AccessPoints'
import { getDistanceInMeters } from '../Geo'
import { normalizePointCoordinates } from './normalizePointCoordinates.helper'
import { recordPlayerWorldPresence } from '../AccessPoints/recordPlayerWorldPresence.helper'
import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl'

import type { AccessPointFeature } from '../../Types/AccessPointFeature.type'

import {
  ACCESS_POINTS_API_BASE_URL,
  ACCESS_POINT_VISIBILITY_REFRESH_METERS
} from '../../Constants/AccessPoints.constants'
import { SPAWN_RADIUS_METERS } from '../../Constants/Game.constants'

type IndexedPoint = {
  feature: AccessPointFeature
  latitude: number
  longitude: number
}

type PointCollection = {
  type: 'FeatureCollection'
  features: AccessPointFeature[]
}

export function createRemotePointOfInterestMap(
  map: MapLibreMap,
  initialPosition: Coordinates,
  positionRef: { current: Coordinates | null },
  canFetchMissingCells: () => boolean
) {
  const repository = createAccessPointRepository(ACCESS_POINTS_API_BASE_URL)
  let collection: PointCollection = {
    type: 'FeatureCollection',
    features: []
  }
  let indexedPoints: IndexedPoint[] = []
  let lastPosition: Coordinates | null = null
  let lastCellSignature = ''
  let lastCanFetchMissingCells = canFetchMissingCells()
  let lastFailedAt = 0
  let requestRevision = 0
  let isDisposed = false
  let presenceInterval: number | null = null
  let presenceRequest: Promise<void> | null = null

  const updatePlayerPresence = async () => {
    if (isDisposed || presenceRequest) return presenceRequest

    const position = positionRef.current ?? initialPosition
    presenceRequest = recordPlayerWorldPresence(position)
      .catch((error) => {
        console.warn('Could not update authenticated player location.', error)
      })
      .finally(() => {
        presenceRequest = null
      })

    return presenceRequest
  }

  const updateVisiblePointOfInterests = async (center: Coordinates) => {
    const cellIds = getAccessPointCellIds(center)
    const canFetch = canFetchMissingCells()
    const revision = ++requestRevision

    lastPosition = center
    lastCellSignature = cellIds.join('|')

    let features: AccessPointFeature[]

    try {
      features = await repository.loadCells(cellIds, canFetch)
      lastFailedAt = 0
    } catch (error) {
      lastFailedAt = Date.now()
      throw error
    }

    if (revision !== requestRevision) {
      return
    }

    collection = { type: 'FeatureCollection', features }
    indexedPoints = features.flatMap((feature) => {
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

    const visiblePoints = indexedPoints.filter(
      (point) =>
        getDistanceInMeters(center, {
          latitude: point.latitude,
          longitude: point.longitude
        }) <= SPAWN_RADIUS_METERS
    )
    const source = map.getSource('pois') as GeoJSONSource | undefined

    if (!source) {
      return
    }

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

  const load = async () => {
    await repository.initialize()
    await updateVisiblePointOfInterests(positionRef.current ?? initialPosition)
    await updatePlayerPresence()

    if (presenceInterval === null) {
      presenceInterval = window.setInterval(() => {
        void updatePlayerPresence()
      }, 15000)
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return true
  }

  const handleVisibilityChange = () => {
    if (!document.hidden) {
      void updatePlayerPresence()
    }
  }

  const dispose = () => {
    isDisposed = true

    if (presenceInterval !== null) {
      window.clearInterval(presenceInterval)
      presenceInterval = null
    }

    document.removeEventListener('visibilitychange', handleVisibilityChange)
  }

  const shouldUpdate = (position: Coordinates) => {
    const canFetch = canFetchMissingCells()
    const resumedAfterFastMovement = canFetch && !lastCanFetchMissingCells
    lastCanFetchMissingCells = canFetch

    if (!canFetch) {
      return false
    }

    const cellSignature = getAccessPointCellIds(position).join('|')
    const distanceFromLastUpdate = lastPosition
      ? getDistanceInMeters(lastPosition, position)
      : Number.POSITIVE_INFINITY

    return (
      resumedAfterFastMovement ||
      lastPosition === null ||
      distanceFromLastUpdate >= ACCESS_POINT_VISIBILITY_REFRESH_METERS ||
      cellSignature !== lastCellSignature ||
      (lastFailedAt > 0 && Date.now() - lastFailedAt >= 10000)
    )
  }

  return {
    load,
    updateVisiblePointOfInterests,
    getCollection: () => collection,
    shouldUpdate,
    dispose
  }
}
