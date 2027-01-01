export function isHorizontalSwipe(
  deltaX: number,
  deltaY: number,
  minimumDistance: number,
  axisRatio: number
): boolean {
  return (
    Math.abs(deltaX) >= minimumDistance &&
    Math.abs(deltaX) >= Math.abs(deltaY) * axisRatio
  )
}
