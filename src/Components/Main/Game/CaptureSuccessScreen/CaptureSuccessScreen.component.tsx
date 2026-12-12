import type { FC } from 'react'

import type { CaptureRewards, DigimonSpecies } from '../../../../Types'
import { getTexts } from '../../../../Helpers/Language'

import { Button } from '../../../../DesignSystem/Button'
import { AsyncOperationFeedback } from '../../../Global/AsyncOperationFeedback'
import { CaptureRewardsList } from '../CaptureRewardsList'

import './CaptureSuccessScreen.style.css'

type CaptureSuccessScreenProps = {
  species: DigimonSpecies
  rewards: CaptureRewards
  isSaving: boolean
  saveError: string | null
  onRetry: () => void
  onViewDigimon: () => void
  onReturnToMap: () => void
}

export const CaptureSuccessScreen: FC<CaptureSuccessScreenProps> = ({
  species,
  rewards,
  isSaving,
  saveError,
  onRetry,
  onViewDigimon,
  onReturnToMap
}) => (
  <section
    className="capture-success-screen game-screen-surface"
    role="dialog"
    aria-modal="true"
    aria-labelledby="capture-success-screen-title"
  >
    <div className="capture-success-screen-content">
      <p
        id="capture-success-screen-title"
        className="capture-success-screen-result"
      >
        {getTexts('GAME_CAPTURE_SUCCESS_TITLE')}
      </p>
      <CaptureRewardsList species={species} rewards={rewards} />
      <AsyncOperationFeedback
        isSaving={isSaving}
        savingMessage={getTexts('GAME_CAPTURE_SAVING')}
        errorMessage={saveError}
        retryLabel={getTexts('GAME_CAPTURE_RETRY')}
        onRetry={onRetry}
      />
      {!isSaving && !saveError && (
        <div className="capture-success-screen-actions">
          <Button
            autoFocus
            type="button"
            className="capture-success-screen-button"
            onClick={onViewDigimon}
          >
            {getTexts('UI_VIEW_DIGIMON')}
          </Button>
          <Button
            type="button"
            variant="secondary"
            className="capture-success-screen-button"
            onClick={onReturnToMap}
          >
            {getTexts('UI_RETURN_TO_MAP')}
          </Button>
        </div>
      )}
    </div>
  </section>
)
