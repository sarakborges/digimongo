import type { MutableRefObject } from 'react'

import type { Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates, DigimonEncounter } from '../../Types'

import { SPAWN_RADIUS_METERS } from '../../Constants/Game.constants'

import { getDistanceInMeters } from '../Geo'
import { getMarkerHit } from './getMarkerHit.helper'

type RegisterSpawnTokenSelectionOptions = {
  map: MapLibreMap
  positionRef: MutableRefObject<Coordinates | null>
  tokensRef: MutableRefObject<DigimonEncounter[]>
  isClickSuppressed: () => boolean
  canInteract: () => boolean
  onSelect: (encounter: DigimonEncounter) => void
}

export function registerSpawnTokenSelection({
  map,
  positionRef,
  tokensRef,
  isClickSuppressed,
  canInteract,
  onSelect
}: RegisterSpawnTokenSelectionOptions) {
  map.on('click', (event) => {
    if (!canInteract() || isClickSuppressed()) {
      return
    }

    const currentPosition = positionRef.current
    const clickPoint: [number, number] = [event.point.x, event.point.y]
    const markerHit = currentPosition
      ? getMarkerHit(map, clickPoint, currentPosition, tokensRef.current)
      : null

    if (!currentPosition || markerHit !== 'token') {
      return
    }

    let selectedEncounter: DigimonEncounter | null = null
    let nearestDistance = 26 * 26

    for (const encounter of tokensRef.current) {
      const markerPoint = map.project([
        encounter.longitude,
        encounter.latitude
      ])
      const deltaX = markerPoint.x - event.point.x
      const deltaY = markerPoint.y - event.point.y
      const distance = deltaX * deltaX + deltaY * deltaY

      if (distance <= nearestDistance) {
        nearestDistance = distance
        selectedEncounter = encounter
      }
    }

    const isWithinSpawnRadius =
      selectedEncounter !== null &&
      getDistanceInMeters(currentPosition, selectedEncounter) <=
        SPAWN_RADIUS_METERS

    if (!isWithinSpawnRadius || !selectedEncounter) {
      return
    }

    onSelect(selectedEncounter)
  })
}
