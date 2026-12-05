import type { FC, TransitionEvent } from 'react'

import { Button } from '../../../../DesignSystem/Button'

import { getTexts } from '../../../../Helpers/Language'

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
            <h1>{getTexts('GAME_LOCATION_UNAVAILABLE_TITLE')}</h1>
            <p>{error}</p>
            <Button type="button" onClick={onRetry}>
              {getTexts('GAME_LOCATION_TRY_AGAIN')}
            </Button>
          </>
        ) : (
          <>
            <span className="loading-screen-spinner" aria-hidden="true" />
            <h1>{getTexts('GAME_LOCATION_FETCHING_TITLE')}</h1>
            <p>{getTexts('GAME_LOCATION_FETCHING_DESCRIPTION')}</p>
          </>
        )}
      </div>
    </section>
  )
}
