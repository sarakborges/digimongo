import type { MutableRefObject } from 'react'

import { getMarkerHit } from './GetMarkerHit.Helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates, DigimonEncounter } from '@/Types/Index'

import { SPAWN_RADIUS_METERS } from '@/Constants/Game.Constants'

import { getDistanceInMeters } from '@/Helpers/Geo/Index'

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
    map.getCanvas().style.cursor =
      markerHit === 'token' || pointOfInterestHit || dungeonHit ? 'pointer' : ''
  })
}
