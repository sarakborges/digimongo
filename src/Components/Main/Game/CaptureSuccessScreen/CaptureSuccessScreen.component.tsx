import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'
import { FaBolt, FaMicrochip } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './CaptureSuccessScreen.style.css'

type CaptureSuccessScreenProps = {
  digimon: CapturedDigimon
  species: DigimonSpecies
  rewards: { digitalEnergy: number; speciesCode: number }
  onViewDigimon: () => void
  onReturnToMap: () => void
}

export const CaptureSuccessScreen: FC<CaptureSuccessScreenProps> = ({
  digimon,
  species,
  rewards,
  onViewDigimon,
  onReturnToMap
}) => (
  <section
    className="capture-success-screen"
    role="dialog"
    aria-modal="true"
    aria-labelledby="capture-success-screen-title"
  >
    <div className="capture-success-screen-content">
      <p className="capture-success-screen-result">
        {getTexts('GAME_CAPTURE_SUCCESS_TITLE')}
      </p>

      <h1
        id="capture-success-screen-title"
        className="capture-success-screen-name"
      >
        {digimon.name}
      </h1>

      {(rewards.digitalEnergy > 0 || rewards.speciesCode > 0) && (
        <div
          className="capture-success-screen-rewards"
          aria-label={getTexts('GAME_CAPTURE_REWARDS_LABEL')}
          role="status"
        >
          {rewards.digitalEnergy > 0 && (
            <p>
              <FaBolt aria-hidden="true" />
              {getTexts('GAME_CAPTURE_REWARD_DIGITAL_ENERGY', {
                '{{COUNT}}': String(rewards.digitalEnergy)
              })}
            </p>
          )}
          {rewards.speciesCode > 0 && (
            <p>
              <FaMicrochip aria-hidden="true" />
              {getTexts('GAME_CAPTURE_REWARD_SPECIES_CODE', {
                '{{COUNT}}': String(rewards.speciesCode),
                '{{NAME}}': species.name.toUpperCase()
              })}
            </p>
          )}
        </div>
      )}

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
