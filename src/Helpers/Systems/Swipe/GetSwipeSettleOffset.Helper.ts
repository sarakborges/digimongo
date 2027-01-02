import type { SwipeDirection } from '@/Types/Index'

export function getSwipeSettleOffset(
  direction: SwipeDirection,
  width: number
): number {
  return direction === 1 ? -width : width
}
