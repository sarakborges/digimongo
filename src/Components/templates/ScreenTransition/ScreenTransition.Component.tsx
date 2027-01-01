import type { AnimationEvent } from 'react'

import '@/Components/templates/ScreenTransition/ScreenTransition.Style.css'
import type { ScreenTransitionProps } from '@/Components/templates/ScreenTransition/ScreenTransition.Type'

export function ScreenTransition({
  transitionKey,
  onTransitionEnd,
  blocksInteraction = false
}: ScreenTransitionProps) {
  if (transitionKey === 0) return null

  function handleAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      onTransitionEnd(transitionKey)
    }
  }

  return (
    <div
      key={transitionKey}
      className="screen-transition"
      data-blocking={blocksInteraction}
      aria-hidden="true"
      onAnimationEnd={handleAnimationEnd}
    />
  )
}
