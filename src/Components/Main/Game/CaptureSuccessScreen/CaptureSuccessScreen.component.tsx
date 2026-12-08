import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { DigimonSpecies } from '../../../../Types'
import { FaBolt, FaMicrochip, FaStar } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './CaptureSuccessScreen.style.css'

type CaptureSuccessScreenProps = {
  species: DigimonSpecies
  rewards: {
    digitalEnergy: number
    speciesCode: number
    experience: number
    noErrorsBonus: number
  }
  onViewDigimon: () => void
  onReturnToMap: () => void
}

export const CaptureSuccessScreen: FC<CaptureSuccessScreenProps> = ({
  species,
  rewards,
  onViewDigimon,
  onReturnToMap
}) => {
  const hasRewards =
    rewards.experience > 0 ||
    rewards.digitalEnergy > 0 ||
    rewards.speciesCode > 0

  return (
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

        {hasRewards && (
          <div
            className="capture-success-screen-rewards"
            aria-label={getTexts('GAME_CAPTURE_REWARDS_LABEL')}
            role="status"
          >
            {rewards.experience > 0 && (
              <p>
                <FaStar aria-hidden="true" />
                {getTexts('GAME_CAPTURE_REWARD_EXPERIENCE', {
                  '{{COUNT}}': String(rewards.experience)
                })}
              </p>
            )}
            {rewards.noErrorsBonus > 0 && (
              <p>
                <FaStar aria-hidden="true" />
                {getTexts('GAME_CAPTURE_NO_ERRORS_BONUS', {
                  '{{COUNT}}': String(rewards.noErrorsBonus)
                })}
              </p>
            )}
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
}
