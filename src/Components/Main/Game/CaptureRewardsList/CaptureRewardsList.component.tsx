import type { FC } from 'react'

import type { CaptureRewards, DigimonSpecies } from '../../../../Types'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'
import {
  getCaptureRewardCategories
} from '../../../../Helpers/Systems/Capture/getCaptureRewardCategories.helper'

import './CaptureRewardsList.style.css'

type CaptureRewardsListProps = {
  rewards: CaptureRewards
  species: DigimonSpecies
}

export const CaptureRewardsList: FC<CaptureRewardsListProps> = ({
  rewards,
  species
}) => {
  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const categories = getCaptureRewardCategories(
    rewards,
    species,
    getTextLocale()
  )

  if (categories.length === 0) {
    return null
  }

  return (
    <div
      className="capture-rewards-list"
      aria-label={getTexts('GAME_CAPTURE_REWARDS_LABEL')}
      role="status"
    >
      <div className="capture-rewards-list-total">
        <span>{getTexts('GAME_CAPTURE_TOTAL_EXP_LABEL')}</span>
        <strong>
          +{numberFormatter.format(
            rewards.experience +
              rewards.firstSpeciesBonus +
              rewards.dailyBonus +
              rewards.noErrorsBonus
          )} XP
        </strong>
      </div>
      {categories.map((category) => (
        <section className="capture-rewards-list-category" key={category.label}>
          <div className="capture-rewards-list-entries">
            {category.entries.map((entry) => (
              <div className="capture-rewards-list-entry" key={entry.label}>
                <span>{entry.label}</span>
                <strong>{entry.value}</strong>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
