import type { FC, TransitionEvent } from 'react'

import { Button } from '../../../../DesignSystem/Button'

import './LoadingScreen.style.css'

type LoadingScreenProps = {
  error: string
  mapReady: boolean
  onRetry: () => void
  onFinished: () => void
}

export const LoadingScreen: FC<LoadingScreenProps> = ({
  error,
  mapReady,
  onRetry,
  onFinished
}) => {
  function handleTransitionEnd(event: TransitionEvent<HTMLElement>) {
    if (event.propertyName === 'opacity' && mapReady) {
      onFinished()
    }
  }

  return (
    <section
      className={`loading-screen ${mapReady ? 'loading-screen-leaving' : ''}`}
      role="status"
      aria-live="polite"
      onTransitionEnd={handleTransitionEnd}
    >
      <div className="loading-screen-content">
        {error ? (
          <>
            <h1>Location unavailable</h1>
            <p>{error}</p>
            <Button type="button" onClick={onRetry}>
              Try again
            </Button>
          </>
        ) : (
          <>
            <span className="loading-screen-spinner" aria-hidden="true" />
            <h1>Fetching your location</h1>
            <p>Finding your starting point in the Digital World.</p>
          </>
        )}
      </div>
    </section>
  )
}
