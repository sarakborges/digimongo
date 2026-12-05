import type { Coordinates, DigimonEncounter } from '../../Types'
import { isInsideCircle } from './isInsideCircle.helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

export function getMarkerHit(
  map: MapLibreMap,
  point: [number, number],
  position: Coordinates | null,
  encounters: DigimonEncounter[]
): 'player' | 'token' | null {
  if (!position) {
    return null
  }

  const playerPoint = map.project([position.longitude, position.latitude])

  if (isInsideCircle([playerPoint.x, playerPoint.y], point, 12)) {
    return 'player'
  }

  for (const encounter of encounters) {
    const encounterPoint = map.project([
      encounter.longitude,
      encounter.latitude
    ])

    if (isInsideCircle([encounterPoint.x, encounterPoint.y], point, 26)) {
      return 'token'
    }
  }

  return null
}
