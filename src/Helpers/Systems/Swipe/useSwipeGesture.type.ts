import type { PointerEvent as ReactPointerEvent } from 'react'

import type { SwipeDirection, SwipeInteractionState } from '../../../Types'

export type SwipeGestureState<Target> = {
  offsetX: number
  target: Target | null
  status: SwipeInteractionState
}

export type UseSwipeGestureProps<Target> = {
  getNavigationTarget: (direction: SwipeDirection) => Target | null
  onNavigate: (target: Target) => void
  getViewport?: (surface: HTMLElement) => HTMLElement
  canStart?: (event: ReactPointerEvent<HTMLElement>) => boolean
  onBoundarySwipe?: (direction: SwipeDirection) => boolean
}
