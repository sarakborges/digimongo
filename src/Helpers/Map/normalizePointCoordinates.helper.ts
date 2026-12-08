export function normalizePointCoordinates(
  value: unknown
): [number, number] | null {
  let coordinates = value

  if (typeof coordinates === 'string') {
    try {
      coordinates = JSON.parse(coordinates)
    } catch {
      return null
    }
  }

  if (
    !Array.isArray(coordinates) ||
    coordinates.length < 2 ||
    !Number.isFinite(Number(coordinates[0])) ||
    !Number.isFinite(Number(coordinates[1]))
  ) {
    return null
  }

  return [Number(coordinates[0]), Number(coordinates[1])]
}
