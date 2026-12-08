export function findFirstPointAtLatitude<T extends { latitude: number }>(
  points: T[],
  latitude: number
): number {
  let lowerBound = 0
  let upperBound = points.length

  while (lowerBound < upperBound) {
    const middle = Math.floor((lowerBound + upperBound) / 2)

    if (points[middle].latitude < latitude) {
      lowerBound = middle + 1
    } else {
      upperBound = middle
    }
  }

  return lowerBound
}
