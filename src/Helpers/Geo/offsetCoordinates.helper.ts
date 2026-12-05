import type { Coordinates } from '../../Types'

import { EARTH_RADIUS_METERS } from '../../Constants/Geo.constants'

export function offsetCoordinates(
  origin: Coordinates,
  eastMeters: number,
  northMeters: number
): Coordinates {
  const latitudeRadians = (origin.latitude * Math.PI) / 180

  return {
    ...origin,
    latitude:
      origin.latitude + (northMeters / EARTH_RADIUS_METERS) * (180 / Math.PI),
    longitude:
      origin.longitude +
      (eastMeters / (EARTH_RADIUS_METERS * Math.cos(latitudeRadians))) *
        (180 / Math.PI)
  }
}
