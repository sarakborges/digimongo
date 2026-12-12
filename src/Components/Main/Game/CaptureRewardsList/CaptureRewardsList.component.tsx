import type { FC } from 'react'

import type { CaptureRewards, DigimonSpecies } from '../../../../Types'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'
import { getCaptureRewardCategories } from '../../../../Helpers/Systems/Capture/getCaptureRewardCategories.helper'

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
  const experienceEntries =
    categories.find(
      ({ label }) => label === getTexts('GAME_CAPTURE_REWARDS_CATEGORY_EXP')
    )?.entries ?? []
  const codeEntries =
    categories.find(
      ({ label }) => label === getTexts('GAME_CAPTURE_REWARDS_CATEGORY_CODE')
    )?.entries ?? []
  const otherEntries =
    categories.find(
      ({ label }) => label === getTexts('GAME_CAPTURE_REWARDS_CATEGORY_OTHER')
    )?.entries ?? []
  const resourceEntries = [
    ...codeEntries,
    ...otherEntries.filter(
      ({ label }) => label !== getTexts('GAME_CAPTURE_PATTERN_DISCOVERED_LABEL')
    )
  ]
  const additionalEntries = otherEntries.filter(
    ({ label }) => label === getTexts('GAME_CAPTURE_PATTERN_DISCOVERED_LABEL')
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
      {experienceEntries.length > 0 && (
        <div className="capture-rewards-list-experience">
          {experienceEntries.map((entry) => (
            <div className="capture-rewards-list-entry" key={entry.label}>
              <span>{entry.label}</span>
              <strong>{entry.value}</strong>
            </div>
          ))}
        </div>
      )}
      <div className="capture-rewards-list-total">
        <span>{getTexts('GAME_CAPTURE_TOTAL_EXP_LABEL')}</span>
        <strong>
          +
          {numberFormatter.format(
            rewards.experience +
              rewards.firstSpeciesBonus +
              rewards.dailyBonus +
              rewards.noErrorsBonus
          )}{' '}
          XP
        </strong>
      </div>
      {resourceEntries.length > 0 && (
        <div className="capture-rewards-list-resources">
          {resourceEntries.map((entry) => (
            <div className="capture-rewards-list-resource" key={entry.label}>
              <span>{entry.label}</span>
              <strong>{entry.value}</strong>
            </div>
          ))}
        </div>
      )}
      {additionalEntries.map((entry) => (
        <div className="capture-rewards-list-entry" key={entry.label}>
          <span>{entry.label}</span>
          <strong>{entry.value}</strong>
        </div>
      ))}
    </div>
  )
}
