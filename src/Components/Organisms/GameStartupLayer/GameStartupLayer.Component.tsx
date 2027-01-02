import type { GameStartupLayerProps } from './GameStartupLayer.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { Button } from '@/DesignSystem/Button/Index'

import { LoadingScreen } from '@/Components/Organisms/LoadingScreen/Index'

import './GameStartupLayer.Style.css'

export function GameStartupLayer({
  status,
  locationError,
  onRetry,
  onFinished
}: GameStartupLayerProps) {
  if (status === 'session-error') {
    return (
      <div className="game-session-error" role="alert">
        <h1 data-slot="title">{getTexts('GAME_PLAYER_SESSION_ERROR_TITLE')}</h1>
        <p data-slot="description">
          {getTexts('GAME_PLAYER_SESSION_ERROR_DESCRIPTION')}
        </p>
        <Button size="large" onClick={onRetry}>
          {getTexts('GAME_LOCATION_TRY_AGAIN')}
        </Button>
      </div>
    )
  }

  if (status === 'complete') return null

  return (
    <LoadingScreen
      error={locationError}
      isReady={status === 'transitioning'}
      onRetry={onRetry}
      onFinished={onFinished}
    />
  )
}
