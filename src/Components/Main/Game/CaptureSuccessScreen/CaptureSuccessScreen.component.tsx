import type { FC } from 'react'
import { FaBolt, FaMicrochip } from 'react-icons/fa6'

import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'

import { getDigimonCp } from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'

import { Button } from '../../../../DesignSystem/Button'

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
      <div className="capture-success-screen-visual">
        <div className="capture-success-screen-orbit" aria-hidden="true" />
        <img src={species.image} alt={species.name} draggable={false} />
      </div>

      <p className="capture-success-screen-result">
        {getTexts('GAME_CAPTURE_SUCCESS_TITLE')}
      </p>

      <h1
        id="capture-success-screen-title"
        className="capture-success-screen-name"
      >
        {digimon.name}
      </h1>

      <p className="game-cp capture-success-screen-cp">
        <span>{getTexts('DIGIMON_CP_LABEL')}</span>
        {getDigimonCp(species, digimon) ?? '—'}
      </p>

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
