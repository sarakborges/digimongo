import { type AnimationEvent } from 'react'

import './ScreenTransition.style.css'

type ScreenTransitionProps = {
  transitionKey: number
  onTransitionEnd: (transitionKey: number) => void
  blocksInteraction?: boolean
}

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
      className={
        blocksInteraction
          ? 'screen-transition screen-transition-blocking'
          : 'screen-transition'
      }
      aria-hidden="true"
      onAnimationEnd={handleAnimationEnd}
    />
  )
}
