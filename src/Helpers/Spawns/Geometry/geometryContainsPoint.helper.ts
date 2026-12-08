import type { SpawnAreaGeometry } from '../../../Types'
import { getPolygons } from './getPolygons.helper'
import { isPointInRing } from './isPointInRing.helper'

export function geometryContainsPoint(
  geometry: SpawnAreaGeometry,
  longitude: number,
  latitude: number
): boolean {
  for (const rings of getPolygons(geometry)) {
    const outerRing = rings[0]

    if (!outerRing || !isPointInRing(longitude, latitude, outerRing)) {
      continue
    }

    const isInHole = rings
      .slice(1)
      .some((hole) => isPointInRing(longitude, latitude, hole))

    if (!isInHole) {
      return true
    }
  }

  return false
}

