import type { MutableRefObject } from 'react'

import type { Coordinates, DigimonEncounter } from '../../Types'
import { getDistanceInMeters } from '../Geo'
import { isInsideCircle } from './isInsideCircle.helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

import { SPAWN_RADIUS_METERS } from '../../Constants/Game.constants'

type RegisterSpawnTokenSelectionOptions = {
  map: MapLibreMap
  positionRef: MutableRefObject<Coordinates | null>
  tokensRef: MutableRefObject<DigimonEncounter[]>
  consumeClickSuppression: () => boolean
  canInteract: () => boolean
  onSelect: (encounter: DigimonEncounter) => void
}

export function registerSpawnTokenSelection({
  map,
  positionRef,
  tokensRef,
  consumeClickSuppression,
  canInteract,
  onSelect
}: RegisterSpawnTokenSelectionOptions) {
  map.on('click', 'spawn-token-art', (event) => {
    if (!canInteract() || consumeClickSuppression()) {
      return
    }

    if (
      map.queryRenderedFeatures(event.point, {
        layers: ['player-position-marker']
      }).length > 0
    ) {
      return
    }

    if (
      map.queryRenderedFeatures(event.point, {
        layers: ['poi-marker', 'dungeon-marker']
      }).length > 0
    ) {
      return
    }

    const currentPosition = positionRef.current
    const feature = event.features?.find(
      (item) => item.geometry.type === 'Point'
    )

    if (!currentPosition || !feature || feature.geometry.type !== 'Point') {
      return
    }

    const encounterId = feature.properties?.id

    if (typeof encounterId !== 'string') {
      return
    }

    const encounter = tokensRef.current.find(
      (token) => token.id === encounterId
    )

    if (!encounter) {
      return
    }

    const [longitude, latitude] = feature.geometry.coordinates
    const markerPoint = map.project([longitude, latitude])
    const clickPoint: [number, number] = [event.point.x, event.point.y]

    if (!isInsideCircle([markerPoint.x, markerPoint.y], clickPoint, 26)) {
      return
    }

    const clickCoordinates = {
      latitude: event.lngLat.lat,
      longitude: event.lngLat.lng
    }

    if (
      getDistanceInMeters(currentPosition, clickCoordinates) >
      SPAWN_RADIUS_METERS
    ) {
      return
    }

    onSelect(encounter)
  })
}
