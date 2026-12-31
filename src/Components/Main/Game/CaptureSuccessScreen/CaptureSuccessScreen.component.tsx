import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import { AsyncOperationFeedback } from '@/Components/Global/AsyncOperationFeedback'
import { CaptureRewardsList } from '@/Components/Main/Game/CaptureRewardsList'
import '@/Components/Main/Game/CaptureSuccessScreen/CaptureSuccessScreen.style.css'
import type { CaptureSuccessScreenProps } from '@/Components/Main/Game/CaptureSuccessScreen/CaptureSuccessScreen.type'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'

export const CaptureSuccessScreen: FC<CaptureSuccessScreenProps> = ({
  species,
  rewards,
  saveError,
  onRetry,
  onAction
}) => (
  <GameScreenLayout
    data-layer="dialog"
    data-enter-animation="fade"
    data-capture-success-screen
    role="dialog"
    aria-modal="true"
    aria-label={saveError ?? getTexts('GAME_CAPTURE_SUCCESS_TITLE')}
  >
    <div className="capture-success-screen-content">
      {!saveError && (
        <div className="capture-success-screen-rewards">
          <p
            id="capture-success-screen-title"
            className="capture-success-screen-result"
          >
            {getTexts('GAME_CAPTURE_SUCCESS_TITLE')}
          </p>
          <CaptureRewardsList species={species} rewards={rewards} />
        </div>
      )}
      <div className="capture-success-screen-footer">
        <AsyncOperationFeedback
          isSaving={false}
          errorMessage={saveError}
          retryLabel={getTexts('GAME_CAPTURE_RETRY')}
          onRetry={onRetry}
        />
        <div className="capture-success-screen-actions">
          {!saveError && (
            <Button
              autoFocus
              type="button"
              fullWidth
              onClick={() => onAction('view-digimon')}
            >
              {getTexts('UI_VIEW_DIGIMON')}
            </Button>
          )}
          <Button
            type="button"
            variant="secondary"
            fullWidth
            onClick={() => onAction('return-to-map')}
          >
            {getTexts('UI_RETURN_TO_MAP')}
          </Button>
        </div>
      </div>
    </div>
  </GameScreenLayout>
)
