import { SWIPE_EDGE_RESISTANCE } from '../../../Constants/Swipe.constants'

export function getSwipeDragOffset(
  deltaX: number,
  canNavigate: boolean
): number {
  return canNavigate ? deltaX : deltaX * SWIPE_EDGE_RESISTANCE
}
