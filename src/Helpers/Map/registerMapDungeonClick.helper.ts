import type { MutableRefObject } from 'react'

import type {
  Coordinates,
  DigimonEncounter,
  PointOfInterest
} from '../../Types'
import { getDistanceInMeters } from '../Geo'
import { createPointOfInterestMap } from './createPointOfInterestMap.helper'
import { getMarkerHit } from './getMarkerHit.helper'
import { getTopmostMapInteractionLayer } from './getTopmostMapInteractionLayer.helper'
import { normalizePointCoordinates } from './normalizePointCoordinates.helper'
import { normalizePointTags } from './normalizePointTags.helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

import { SPAWN_RADIUS_METERS } from '../../Constants/Game.constants'

type RegisterMapDungeonClickOptions = {
  map: MapLibreMap
  positionRef: MutableRefObject<Coordinates | null>
  tokensRef: MutableRefObject<DigimonEncounter[]>
  poiMap: ReturnType<typeof createPointOfInterestMap>
  isClickSuppressed: () => boolean
  isDisposed: () => boolean
  canInteract: () => boolean
  onSelect: (dungeon: PointOfInterest) => void
}

export function registerMapDungeonClick({
  map,
  positionRef,
  tokensRef,
  poiMap,
  isClickSuppressed,
  isDisposed,
  canInteract,
  onSelect
}: RegisterMapDungeonClickOptions) {
  map.on('click', async (event) => {
    const currentPosition = positionRef.current
    const clickPoint: [number, number] = [event.point.x, event.point.y]

    if (
      isClickSuppressed() ||
      !canInteract() ||
      !currentPosition ||
      getMarkerHit(map, clickPoint, currentPosition, tokensRef.current) ===
        'token' ||
      getTopmostMapInteractionLayer(map, event.point) !== 'dungeon-marker'
    ) {
      return
    }

    const feature = map
      .queryRenderedFeatures(event.point, { layers: ['dungeon-marker'] })
      .find((item) => item.geometry.type === 'Point')

    if (!feature || feature.geometry.type !== 'Point') {
      return
    }

    const dungeonProperties = feature.properties ?? {}
    const poiId = String(dungeonProperties.poiId ?? '')
    const dungeonCoordinates =
      normalizePointCoordinates(dungeonProperties.originalCoordinates) ??
      normalizePointCoordinates(feature.geometry.coordinates)

    if (
      !poiId ||
      !dungeonCoordinates ||
      getDistanceInMeters(currentPosition, {
        latitude: dungeonCoordinates[1],
        longitude: dungeonCoordinates[0]
      }) > SPAWN_RADIUS_METERS
    ) {
      return
    }

    let poiCollection = poiMap.getCollection()

    if (!poiCollection) {
      await poiMap.load()
      poiCollection = poiMap.getCollection()
    }

    const latestPosition = positionRef.current

    if (isDisposed() || !canInteract() || !latestPosition) {
      return
    }

    const poiFeature = poiCollection?.features.find(
      (item) => String(item.properties?.id ?? item.id ?? '') === poiId
    )
    const poiProperties = poiFeature?.properties ?? {}
    const poiCoordinates =
      normalizePointCoordinates(poiProperties.originalCoordinates) ??
      (poiFeature?.geometry?.type === 'Point'
        ? normalizePointCoordinates(poiFeature.geometry.coordinates)
        : null) ??
      normalizePointCoordinates(feature.geometry.coordinates)

    if (
      !poiCoordinates ||
      getDistanceInMeters(latestPosition, {
        latitude: poiCoordinates[1],
        longitude: poiCoordinates[0]
      }) > SPAWN_RADIUS_METERS
    ) {
      return
    }

    const imageUrl =
      typeof poiProperties.imageUrl === 'string' && poiProperties.imageUrl
        ? poiProperties.imageUrl
        : typeof dungeonProperties.imageUrl === 'string' &&
            dungeonProperties.imageUrl
          ? dungeonProperties.imageUrl
          : undefined

    onSelect({
      id: String(poiProperties.id ?? poiId),
      name: String(
        poiProperties.name ?? dungeonProperties.poiName ?? 'Unnamed POI'
      ),
      category: String(
        poiProperties.category ?? dungeonProperties.poiCategory ?? 'other'
      ),
      categoryValue: String(
        poiProperties.categoryValue ??
          dungeonProperties.poiCategoryValue ??
          'point'
      ),
      available: poiProperties.available === true,
      osmUrl: String(poiProperties.osmUrl ?? ''),
      ...(imageUrl ? { imageUrl } : {}),
      latitude: poiCoordinates[1],
      longitude: poiCoordinates[0],
      tags: normalizePointTags(poiProperties.tags)
    })
  })
}
