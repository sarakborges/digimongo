export function getSwipeViewport(
  surface: HTMLElement,
  getViewport?: (surface: HTMLElement) => HTMLElement
) {
  return getViewport?.(surface) ?? surface
}
