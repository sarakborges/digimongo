import type { MutableRefObject } from 'react'

import type { Coordinates, DigimonEncounter } from '../../Types'
import { getDistanceInMeters } from '../Geo'
import { getMarkerHit } from './getMarkerHit.helper'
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
    const pointOfInterestHit =
      isInsideSpawnRadius &&
      map.queryRenderedFeatures(event.point, {
        layers: ['poi-marker']
      }).length > 0
    const dungeonHit =
      map.queryRenderedFeatures(event.point, {
        layers: ['dungeon-marker']
      }).length > 0
    const playerMarkerHit =
      map.queryRenderedFeatures(event.point, {
        layers: ['player-position-marker']
      }).length > 0

    map.getCanvas().style.cursor =
      !playerMarkerHit &&
      (markerHit === 'token' || pointOfInterestHit || dungeonHit)
        ? 'pointer'
        : ''
  })
}
