import type { FC, TransitionEvent } from 'react'

import { Button } from '../../../../DesignSystem/Button'

import { getTexts } from '../../../../Helpers/Language'

import './LoadingScreen.style.css'

type LoadingScreenProps = {
  error: string
  locationReady: boolean
  mapReady: boolean
  pointsOfInterestReady: boolean
  onRetry: () => void
  onFinished: () => void
}

export const LoadingScreen: FC<LoadingScreenProps> = ({
  error,
  locationReady,
  mapReady,
  pointsOfInterestReady,
  onRetry,
  onFinished
}) => {
  const isReady = locationReady && mapReady && pointsOfInterestReady

  function handleTransitionEnd(event: TransitionEvent<HTMLElement>) {
    if (event.propertyName === 'opacity' && isReady) {
      onFinished()
    }
  }

  return (
    <section
      className={`loading-screen ${isReady ? 'loading-screen-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-busy={!isReady && !error}
      onTransitionEnd={handleTransitionEnd}
    >
      <div className="loading-screen-content">
        {!error && (
          <span className="loading-screen-spinner" aria-hidden="true" />
        )}
        <h1>
          {error
            ? getTexts('GAME_LOCATION_UNAVAILABLE_TITLE')
            : getTexts('GAME_LOADING_TITLE')}
        </h1>
        <p>{error || getTexts('GAME_LOADING_DESCRIPTION')}</p>
        <ul
          className="loading-screen-checklist"
          aria-label={getTexts('GAME_LOADING_CHECKLIST_LABEL')}
        >
          <li
            className={`loading-screen-checklist-item ${
              locationReady
                ? 'loading-screen-checklist-item-complete'
                : error
                  ? 'loading-screen-checklist-item-failed'
                  : ''
            }`}
          >
            <span
              className="loading-screen-checklist-indicator"
              aria-hidden="true"
            />
            <span>{getTexts('GAME_LOADING_LOCATION_STEP')}</span>
          </li>
          <li
            className={`loading-screen-checklist-item ${
              pointsOfInterestReady
                ? 'loading-screen-checklist-item-complete'
                : error
                  ? 'loading-screen-checklist-item-pending'
                  : ''
            }`}
          >
            <span
              className="loading-screen-checklist-indicator"
              aria-hidden="true"
            />
            <span>{getTexts('GAME_LOADING_POIS_STEP')}</span>
          </li>
        </ul>
        {error && (
          <Button type="button" onClick={onRetry}>
            {getTexts('GAME_LOCATION_TRY_AGAIN')}
          </Button>
        )}
      </div>
    </section>
  )
}
