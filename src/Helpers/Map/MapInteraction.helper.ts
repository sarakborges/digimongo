import type { Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates, DigimonEncounter } from '../../Types'

export function isInsideCircle(
  first: [number, number],
  second: [number, number],
  radius: number
): boolean {
  const deltaX = first[0] - second[0]
  const deltaY = first[1] - second[1]

  return deltaX * deltaX + deltaY * deltaY <= radius * radius
}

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
    const encounterPoint = map.project([encounter.longitude, encounter.latitude])

    if (isInsideCircle([encounterPoint.x, encounterPoint.y], point, 26)) {
      return 'token'
    }
  }

  return null
}
