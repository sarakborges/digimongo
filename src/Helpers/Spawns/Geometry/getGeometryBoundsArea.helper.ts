import type { SpawnAreaGeometry } from '../../../Types'
import { getPolygons } from './getPolygons.helper'

export function getGeometryBoundsArea(geometry: SpawnAreaGeometry): number {
  let west = Number.POSITIVE_INFINITY
  let east = Number.NEGATIVE_INFINITY
  let south = Number.POSITIVE_INFINITY
  let north = Number.NEGATIVE_INFINITY

  for (const polygon of getPolygons(geometry)) {
    for (const ring of polygon) {
      for (const [longitude, latitude] of ring) {
        if (longitude === undefined || latitude === undefined) {
          continue
        }

        west = Math.min(west, longitude)
        east = Math.max(east, longitude)
        south = Math.min(south, latitude)
        north = Math.max(north, latitude)
      }
    }
  }

  if (!Number.isFinite(west) || !Number.isFinite(south)) {
    return Number.POSITIVE_INFINITY
  }

  return (east - west) * (north - south)
}

