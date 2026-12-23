import type { FC, TransitionEvent } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { GameScreenLayout } from '../GameScreenLayout'
import { GameScreenContentPanel } from '../GameScreenContentPanel'

import { getTexts } from '../../../../Helpers/Language'

import './LoadingScreen.style.css'

type LoadingScreenProps = {
  error: string
  locationReady: boolean
  playerSessionReady: boolean
  mapReady: boolean
  pointsOfInterestReady: boolean
  onRetry: () => void
  onFinished: () => void
}

export const LoadingScreen: FC<LoadingScreenProps> = ({
  error,
  locationReady,
  playerSessionReady,
  mapReady,
  pointsOfInterestReady,
  onRetry,
  onFinished
}) => {
  const isReady =
    locationReady && playerSessionReady && mapReady && pointsOfInterestReady

  function handleTransitionEnd(event: TransitionEvent<HTMLElement>) {
    if (event.propertyName === 'opacity' && isReady) {
      onFinished()
    }
  }

  return (
    <GameScreenLayout
      className={`loading-screen game-screen-surface ${isReady ? 'loading-screen-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-busy={!isReady && !error}
      onTransitionEnd={handleTransitionEnd}
    >
      <GameScreenContentPanel className="loading-screen-content">
        {!error && (
          <span className="loading-screen-spinner" aria-hidden="true" />
        )}
        <h1>
          {error
            ? getTexts('GAME_LOCATION_UNAVAILABLE_TITLE')
            : getTexts('GAME_LOADING_TITLE')}
        </h1>
        {error && <p>{error}</p>}
        {error && (
          <Button type="button" onClick={onRetry}>
            {getTexts('GAME_LOCATION_TRY_AGAIN')}
          </Button>
        )}
      </GameScreenContentPanel>
    </GameScreenLayout>
  )
}
