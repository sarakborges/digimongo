import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { DigimonSpecies } from '../../../../Types'
import { FaBolt, FaMicrochip, FaStar } from 'react-icons/fa6'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'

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
    rewards.noErrorsBonus > 0 ||
    rewards.digitalEnergy > 0 ||
    rewards.speciesCode > 0
  const numberFormatter = new Intl.NumberFormat(getTextLocale())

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
              <div className="capture-success-screen-reward">
                <span className="capture-success-screen-reward-label">
                  <FaStar aria-hidden="true" />
                  <span>
                    {getTexts('GAME_PLAYER_PROFILE_EXPERIENCE_VALUE_LABEL')}
                  </span>
                </span>
                <strong>
                  +{numberFormatter.format(rewards.experience)} XP
                </strong>
              </div>
            )}
            {rewards.noErrorsBonus > 0 && (
              <div className="capture-success-screen-reward">
                <span className="capture-success-screen-reward-label">
                  <FaStar aria-hidden="true" />
                  <span>{getTexts('GAME_CAPTURE_NO_ERRORS_BONUS_LABEL')}</span>
                </span>
                <strong>
                  +{numberFormatter.format(rewards.noErrorsBonus)} XP
                </strong>
              </div>
            )}
            {rewards.digitalEnergy > 0 && (
              <div className="capture-success-screen-reward">
                <span className="capture-success-screen-reward-label">
                  <FaBolt aria-hidden="true" />
                  <span>
                    {getTexts('GAME_PLAYER_PROFILE_DIGITAL_ENERGY_LABEL')}
                  </span>
                </span>
                <strong>
                  +{numberFormatter.format(rewards.digitalEnergy)}
                </strong>
              </div>
            )}
            {rewards.speciesCode > 0 && (
              <div className="capture-success-screen-reward">
                <span className="capture-success-screen-reward-label">
                  <FaMicrochip aria-hidden="true" />
                  <span>
                    {getTexts('DIGIMON_SPECIES_CODE_LABEL', {
                      '{{NAME}}': species.name.toUpperCase()
                    })}
                  </span>
                </span>
                <strong>+{numberFormatter.format(rewards.speciesCode)}</strong>
              </div>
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
