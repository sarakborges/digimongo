import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { CaptureRewards, DigimonSpecies } from '../../../../Types'
import { CaptureRewardsList } from '../CaptureRewardsList'
import { FaRotate } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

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
      {isSaving && (
        <div className="capture-success-screen-save-state" role="status">
          <span className="capture-success-screen-spinner" aria-hidden="true" />
          <span>{getTexts('GAME_CAPTURE_SAVING')}</span>
        </div>
      )}
      {saveError && !isSaving && (
        <div className="capture-success-screen-save-error" role="alert">
          <p>{saveError || getTexts('GAME_CAPTURE_SAVE_ERROR')}</p>
          <Button
            type="button"
            className="capture-success-screen-retry-button"
            aria-label={getTexts('GAME_CAPTURE_RETRY')}
            title={getTexts('GAME_CAPTURE_RETRY')}
            onClick={onRetry}
          >
            <FaRotate aria-hidden="true" />
          </Button>
        </div>
      )}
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
