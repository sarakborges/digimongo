import type { CaptureRewardsListProps } from './CaptureRewardsList.Type'

import { getTextLocale, getTexts } from '@/Helpers/Language/Index'
import { getCaptureRewardCategories } from '@/Helpers/Systems/Capture/GetCaptureRewardCategories.Helper'

import { RewardResourceList } from '@/Components/Molecules/RewardResourceList/Index'

import './CaptureRewardsList.Style.css'

export function CaptureRewardsList({
  rewards,
  species
}: CaptureRewardsListProps) {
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
      <RewardResourceList entries={experienceEntries} density="compact" />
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
      <RewardResourceList
        entries={[
          ...remainingCodeEntries,
          ...(codeFragmentEntry ? [codeFragmentEntry] : [])
        ]}
      />
      <RewardResourceList entries={resourceEntries} />
      {rewards.patternDiscovered && (
        <div className="capture-rewards-list-pattern">
          {getTexts('GAME_CAPTURE_PATTERN_ACQUIRED', {
            '{{NAME}}': species.name
          })}
        </div>
      )}
    </div>
  )
}
