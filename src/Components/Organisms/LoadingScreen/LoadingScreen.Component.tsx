import type { FC } from 'react'

import type { LoadingScreenProps } from './LoadingScreen.Type'

import { getTexts } from '@/Helpers/Language/Index'
import { useLoadingScreenCompletion } from '@/Helpers/Systems/Loading/Index'

import { Button } from '@/DesignSystem/Button/Index'
import { LoadingSpinner } from '@/DesignSystem/LoadingSpinner/Index'

import { ScreenLayout } from '@/Components/Templates/ScreenLayout/Index'

import './LoadingScreen.Style.css'

export const LoadingScreen: FC<LoadingScreenProps> = ({
  error,
  isReady,
  onRetry,
  onFinished
}) => {
  const handleTransitionEnd = useLoadingScreenCompletion(isReady, onFinished)

  return (
    <ScreenLayout
      data-layer="background"
      data-loading-screen
      data-enter-animation={isReady ? undefined : 'slide-up'}
      data-exit-animation="fade"
      data-exiting={isReady}
      role="status"
      aria-live="polite"
      aria-busy={!isReady && !error}
      onTransitionEnd={handleTransitionEnd}
    >
      <div className="loading-screen-content">
        <div className="loading-screen-heading">
          {!error && <LoadingSpinner size="small" speed="fast" />}
          <h1 className="loading-screen-title">
            {error
              ? getTexts('GAME_LOCATION_UNAVAILABLE_TITLE')
              : getTexts('GAME_LOADING_TITLE')}
          </h1>
        </div>
        {error && <p className="loading-screen-description">{error}</p>}
        {error && (
          <Button type="button" onClick={onRetry}>
            {getTexts('GAME_LOCATION_TRY_AGAIN')}
          </Button>
        )}
      </div>
    </ScreenLayout>
  )
}
