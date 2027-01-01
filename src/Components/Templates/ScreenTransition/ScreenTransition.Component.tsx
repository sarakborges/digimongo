import type { AnimationEvent } from 'react'

import type { ScreenTransitionProps } from './ScreenTransition.Type'

import './ScreenTransition.Style.css'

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
