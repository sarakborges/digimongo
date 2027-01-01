import type { MutableRefObject } from 'react'

import { isInsideCircle } from './IsInsideCircle.Helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates, DigimonEncounter } from '@/Types/Index'

import { SPAWN_RADIUS_METERS } from '@/Constants/Game.Constants'

import { getDistanceInMeters } from '@/Helpers/Geo/Index'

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
  map.on('click', 'spawn-token-art', (event) => {
    if (!canInteract() || isClickSuppressed()) {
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

    if (
      getDistanceInMeters(currentPosition, { latitude, longitude }) >
      SPAWN_RADIUS_METERS
    ) {
      return
    }

    onSelect(encounter)
  })
}
