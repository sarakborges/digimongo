import type { TransitionEvent } from 'react'

import type { SwipeInteractionState } from '@/Types/Index'

export function isSwipeTransitionEnd(
  event: TransitionEvent<HTMLDivElement>,
  interactionState: SwipeInteractionState | undefined
): boolean {
  return (
    event.target === event.currentTarget &&
    event.propertyName === 'transform' &&
    interactionState === 'settling'
  )
}
