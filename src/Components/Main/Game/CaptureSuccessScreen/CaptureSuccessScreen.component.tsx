import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { CaptureRewards, DigimonSpecies } from '../../../../Types'
import { CaptureSuccessRewards } from '../CaptureSuccessRewards'

import { getTexts } from '../../../../Helpers/Language'

import './CaptureSuccessScreen.style.css'

type CaptureSuccessScreenProps = {
  species: DigimonSpecies
  rewards: CaptureRewards
  onViewDigimon: () => void
  onReturnToMap: () => void
}

export const CaptureSuccessScreen: FC<CaptureSuccessScreenProps> = ({
  species,
  rewards,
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
      <CaptureSuccessRewards species={species} rewards={rewards} />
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
    </div>
  </section>
)
