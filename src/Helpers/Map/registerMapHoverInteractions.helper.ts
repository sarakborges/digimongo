import type { MutableRefObject } from 'react'

import type { Coordinates, DigimonEncounter } from '../../Types'
import { getDistanceInMeters } from '../Geo'
import { getMarkerHit } from './getMarkerHit.helper'
import { getTopmostMapInteractionLayer } from './getTopmostMapInteractionLayer.helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

import { SPAWN_RADIUS_METERS } from '../../Constants/Game.constants'

type RegisterMapHoverInteractionsOptions = {
  map: MapLibreMap
  positionRef: MutableRefObject<Coordinates | null>
  tokensRef: MutableRefObject<DigimonEncounter[]>
  canInteract: () => boolean
}

export function registerMapHoverInteractions({
  map,
  positionRef,
  tokensRef,
  canInteract
}: RegisterMapHoverInteractionsOptions) {
  map.on('mousemove', (event) => {
    if (!canInteract()) {
      map.getCanvas().style.cursor = ''
      return
    }

    const currentPosition = positionRef.current
    const pointerCoordinates = {
      latitude: event.lngLat.lat,
      longitude: event.lngLat.lng
    }
    const isInsideSpawnRadius =
      currentPosition !== null &&
      getDistanceInMeters(currentPosition, pointerCoordinates) <=
        SPAWN_RADIUS_METERS

    const markerHit = isInsideSpawnRadius
      ? getMarkerHit(
          map,
          [event.point.x, event.point.y],
          currentPosition,
          tokensRef.current
        )
      : null
    const topmostLayer = getTopmostMapInteractionLayer(map, event.point)
    const pointOfInterestHit = topmostLayer === 'poi-marker'
    const dungeonHit = topmostLayer === 'dungeon-marker'
    const playerMarkerHit = topmostLayer === 'player-position-marker'

    map.getCanvas().style.cursor =
      !playerMarkerHit &&
      (markerHit === 'token' || pointOfInterestHit || dungeonHit)
        ? 'pointer'
        : ''
  })
}
