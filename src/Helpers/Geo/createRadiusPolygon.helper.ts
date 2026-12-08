import type { Coordinates } from '../../Types'

import { EARTH_RADIUS_METERS } from '../../Constants/Geo.constants'

export function createRadiusPolygon(center: Coordinates, radius: number) {
  const angularDistance = radius / EARTH_RADIUS_METERS
  const latitude = (center.latitude * Math.PI) / 180
  const longitude = (center.longitude * Math.PI) / 180
  const coordinates: [number, number][] = []

  for (let step = 0; step <= 64; step += 1) {
    const bearing = (step / 64) * Math.PI * 2
    const targetLatitude = Math.asin(
      Math.sin(latitude) * Math.cos(angularDistance) +
        Math.cos(latitude) * Math.sin(angularDistance) * Math.cos(bearing)
    )
    const targetLongitude =
      longitude +
      Math.atan2(
        Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(latitude),
        Math.cos(angularDistance) -
          Math.sin(latitude) * Math.sin(targetLatitude)
      )

    coordinates.push([
      (targetLongitude * 180) / Math.PI,
      (targetLatitude * 180) / Math.PI
    ])
  }

  return {
    type: 'Feature' as const,
    properties: {},
    geometry: {
      type: 'Polygon' as const,
      coordinates: [coordinates]
    }
  }
}
