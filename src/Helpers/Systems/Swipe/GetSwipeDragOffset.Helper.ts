import { SWIPE_EDGE_RESISTANCE } from '@/Constants/Swipe.Constants'

export function getSwipeDragOffset(
  deltaX: number,
  canNavigate: boolean
): number {
  return canNavigate ? deltaX : deltaX * SWIPE_EDGE_RESISTANCE
}
