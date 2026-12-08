import type { CaptureRewards, DigimonSpecies } from '../../../../Types'
import { FaBolt, FaMicrochip, FaStar } from 'react-icons/fa6'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'

import './CaptureSuccessRewards.style.css'

type CaptureSuccessRewardsProps = {
  species: DigimonSpecies
  rewards: CaptureRewards
}

export function CaptureSuccessRewards({
  species,
  rewards
}: CaptureSuccessRewardsProps) {
  const hasRewards =
    rewards.experience > 0 ||
    rewards.noErrorsBonus > 0 ||
    rewards.digitalEnergy > 0 ||
    rewards.speciesCode > 0

  if (!hasRewards) return null

  const numberFormatter = new Intl.NumberFormat(getTextLocale())

  return (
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
          <strong>+{numberFormatter.format(rewards.experience)} XP</strong>
        </div>
      )}
      {rewards.noErrorsBonus > 0 && (
        <div className="capture-success-screen-reward">
          <span className="capture-success-screen-reward-label">
            <FaStar aria-hidden="true" />
            <span>{getTexts('GAME_CAPTURE_NO_ERRORS_BONUS_LABEL')}</span>
          </span>
          <strong>+{numberFormatter.format(rewards.noErrorsBonus)} XP</strong>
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
          <strong>+{numberFormatter.format(rewards.digitalEnergy)}</strong>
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
  )
}
