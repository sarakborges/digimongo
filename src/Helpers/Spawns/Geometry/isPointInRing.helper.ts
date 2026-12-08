import type { SpawnRing } from './SpawnGeometry.type'

export function isPointInRing(
  longitude: number,
  latitude: number,
  ring: SpawnRing
): boolean {
  let inside = false

  for (let index = 0; index < ring.length; index += 1) {
    const previousIndex = index === 0 ? ring.length - 1 : index - 1
    const currentPoint = ring[index]
    const previousPoint = ring[previousIndex]

    if (!currentPoint || !previousPoint) {
      continue
    }

    const [currentLongitude, currentLatitude] = currentPoint
    const [previousLongitude, previousLatitude] = previousPoint

    if (
      currentLongitude === undefined ||
      currentLatitude === undefined ||
      previousLongitude === undefined ||
      previousLatitude === undefined
    ) {
      continue
    }

    const crossesLatitude =
      currentLatitude > latitude !== previousLatitude > latitude
    const crossingLongitude =
      ((previousLongitude - currentLongitude) * (latitude - currentLatitude)) /
        (previousLatitude - currentLatitude) +
      currentLongitude

    if (crossesLatitude && longitude < crossingLongitude) {
      inside = !inside
    }
  }

  return inside
}

