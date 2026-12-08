import type { Coordinates } from '../../Types'

import { EARTH_RADIUS_METERS } from '../../Constants/Geo.constants'

export function getDistanceInMeters(
  first: Pick<Coordinates, 'latitude' | 'longitude'>,
  second: Pick<Coordinates, 'latitude' | 'longitude'>
): number {
  const latitudeDelta = ((second.latitude - first.latitude) * Math.PI) / 180
  const longitudeDelta = ((second.longitude - first.longitude) * Math.PI) / 180
  const firstLatitude = (first.latitude * Math.PI) / 180
  const secondLatitude = (second.latitude * Math.PI) / 180

  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(firstLatitude) *
      Math.cos(secondLatitude) *
      Math.sin(longitudeDelta / 2) ** 2

  const safeHaversine = Math.min(1, Math.max(0, haversine))

  return (
    2 *
    EARTH_RADIUS_METERS *
    Math.atan2(Math.sqrt(safeHaversine), Math.sqrt(1 - safeHaversine))
  )
}
