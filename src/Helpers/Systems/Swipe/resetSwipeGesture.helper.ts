import type { Dispatch, SetStateAction } from 'react'
import type { SwipeGestureState } from './useSwipeGesture.type'

export function resetSwipeGesture<Target>(
  setSwipeState: Dispatch<
    SetStateAction<SwipeGestureState<Target> | null>
  >
) {
  setSwipeState((current) =>
    current?.status === 'dragging'
      ? { ...current, offsetX: 0, target: null, status: 'settling' }
      : current
  )
}
