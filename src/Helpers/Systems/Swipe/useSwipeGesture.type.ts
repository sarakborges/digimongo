import type {
  Dispatch,
  MutableRefObject,
  PointerEvent as ReactPointerEvent,
  SetStateAction
} from 'react'

import type {
  SwipeDirection,
  SwipeDragStart,
  SwipeInteractionState
} from '../../../Types'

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

export type SwipeGestureContext<Target> = {
  dragStartRef: MutableRefObject<SwipeDragStart | null>
  surfaceRef: MutableRefObject<HTMLElement | null>
  swipeState: SwipeGestureState<Target> | null
  setSwipeState: Dispatch<
    SetStateAction<SwipeGestureState<Target> | null>
  >
  getNavigationTarget: (direction: SwipeDirection) => Target | null
  onNavigate: (target: Target) => void
  getViewport?: (surface: HTMLElement) => HTMLElement
  canStart?: (event: ReactPointerEvent<HTMLElement>) => boolean
  onBoundarySwipe?: (direction: SwipeDirection) => boolean
}
