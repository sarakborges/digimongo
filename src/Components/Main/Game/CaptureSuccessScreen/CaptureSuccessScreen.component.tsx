import { Button } from '../../../../DesignSystem/Button'
import { AsyncOperationFeedback } from '../../../Global/AsyncOperationFeedback'
import { CaptureRewardsList } from '../CaptureRewardsList'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenLayout } from '../GameScreenLayout'
import type { CaptureSuccessScreenProps } from './CaptureSuccessScreen.type'

import { getTexts } from '../../../../Helpers/Language'

import './CaptureSuccessScreen.style.css'

export function CaptureSuccessScreen({
  species,
  rewards,
  saveError,
  onRetry,
  onViewDigimon,
  onReturnToMap
}: CaptureSuccessScreenProps) {
  return (
    <GameScreenLayout
      className="capture-success-screen game-screen-surface"
      role="dialog"
      aria-modal="true"
      aria-label={saveError ?? getTexts('GAME_CAPTURE_SUCCESS_TITLE')}
    >
      <GameScreenContentPanel className="capture-success-screen-content">
        {!saveError && (
          <>
            <p
              id="capture-success-screen-title"
              className="capture-success-screen-result"
            >
              {getTexts('GAME_CAPTURE_SUCCESS_TITLE')}
            </p>
            <CaptureRewardsList species={species} rewards={rewards} />
          </>
        )}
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
              className="capture-success-screen-button"
              onClick={onViewDigimon}
            >
              {getTexts('UI_VIEW_DIGIMON')}
            </Button>
          )}
          <Button
            type="button"
            variant="secondary"
            className="capture-success-screen-button"
            onClick={onReturnToMap}
          >
            {getTexts('UI_RETURN_TO_MAP')}
          </Button>
        </div>
      </GameScreenContentPanel>
    </GameScreenLayout>
  )
}
