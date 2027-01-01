export function isInsideCircle(
  first: [number, number],
  second: [number, number],
  radius: number
): boolean {
  const deltaX = first[0] - second[0]
  const deltaY = first[1] - second[1]

  return deltaX * deltaX + deltaY * deltaY <= radius * radius
}
