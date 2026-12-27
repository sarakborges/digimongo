import type { FC } from 'react'

import { Button } from '@/DesignSystem/Button'
import { LoadingSpinner } from '@/DesignSystem/LoadingSpinner'
import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'
import type { LoadingScreenProps } from '@/Components/Main/Game/LoadingScreen/LoadingScreen.type'

import { getTexts } from '@/Helpers/Language'
import { useLoadingScreenCompletion } from '@/Helpers/Systems/Loading'

import '@/Components/Main/Game/LoadingScreen/LoadingScreen.style.css'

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

  const handleTransitionEnd = useLoadingScreenCompletion(isReady, onFinished)

  return (
    <GameScreenLayout
      layer="background"
      insets="loading"
      contentAlignment="center"
      enterAnimation={isReady ? undefined : 'slide-up'}
      exitAnimation="fade"
      isExiting={isReady}
      role="status"
      aria-live="polite"
      aria-busy={!isReady && !error}
      onTransitionEnd={handleTransitionEnd}
    >
      <GameScreenContentPanel variant="loading">
        {!error && <LoadingSpinner size="small" speed="fast" />}
        <h1 className="loading-screen-title">
          {error
            ? getTexts('GAME_LOCATION_UNAVAILABLE_TITLE')
            : getTexts('GAME_LOADING_TITLE')}
        </h1>
        {error && <p className="loading-screen-description">{error}</p>}
        {error && (
          <Button type="button" onClick={onRetry}>
            {getTexts('GAME_LOCATION_TRY_AGAIN')}
          </Button>
        )}
      </GameScreenContentPanel>
    </GameScreenLayout>
  )
}
