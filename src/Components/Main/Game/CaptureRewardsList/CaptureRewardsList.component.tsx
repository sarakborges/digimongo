import type { FC } from 'react'

import { CaptureRewardsResourceList } from '@/Components/Main/Game/CaptureRewardsResourceList'
import type { CaptureRewardsListProps } from '@/Components/Main/Game/CaptureRewardsList/CaptureRewardsList.type'

import { getTextLocale, getTexts } from '@/Helpers/Language'
import { getCaptureRewardCategories } from '@/Helpers/Systems/Capture/getCaptureRewardCategories.helper'

import '@/Components/Main/Game/CaptureRewardsList/CaptureRewardsList.style.css'

export const CaptureRewardsList: FC<CaptureRewardsListProps> = ({
  rewards,
  species
}) => {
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
  const resourceEntries = otherEntries.filter(
    ({ label }) => label !== getTexts('GAME_CAPTURE_PATTERN_DISCOVERED_LABEL')
  )
  const codeFragmentsLabel = getTexts('GAME_CAPTURE_CODE_FRAGMENTS_LABEL')
  const codeFragmentEntry = codeEntries.find(
    ({ label }) => label === codeFragmentsLabel
  )
  const remainingCodeEntries = codeEntries.filter(
    ({ label }) => label !== codeFragmentsLabel
  )
  const totalExperience =
    rewards.experience +
    rewards.firstSpeciesBonus +
    rewards.dailyBonus +
    rewards.noErrorsBonus

  if (categories.length === 0 && !rewards.patternDiscovered) {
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
              <span data-slot="entry-label">{entry.label}</span>
              <strong data-slot="entry-value">{entry.value}</strong>
            </div>
          ))}
        </div>
      )}
      {totalExperience > 0 && (
        <div className="capture-rewards-list-total">
          <span data-slot="total-label">
            {getTexts('GAME_CAPTURE_TOTAL_EXP_LABEL')}
          </span>
          <strong data-slot="total-value">
            {getTexts('GAME_REWARD_EXP_VALUE', {
              '{{COUNT}}': new Intl.NumberFormat(getTextLocale()).format(
                totalExperience
              )
            })}
          </strong>
        </div>
      )}
      <CaptureRewardsResourceList
        entries={[
          ...remainingCodeEntries,
          ...(codeFragmentEntry ? [codeFragmentEntry] : [])
        ]}
      />
      <CaptureRewardsResourceList
        entries={resourceEntries}
        patternName={rewards.patternDiscovered ? species.name : undefined}
      />
    </div>
  )
}
