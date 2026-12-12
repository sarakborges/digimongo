import type { FC } from 'react'

import { Button } from '../../../../../DesignSystem/Button'
import type { AccessPointRewards } from '../../../../../Types'
import { AsyncOperationFeedback } from '../../../../Global/AsyncOperationFeedback'

import { getTextLocale, getTexts } from '../../../../../Helpers/Language'

import './PointOfInterestRewardControls.style.css'

type PointOfInterestRewardControlsProps = {
  isSaving: boolean
  saveError: string | null
  isAvailable: boolean
  cooldownRemainingMs: number
  remainingTime: string
  rewards: AccessPointRewards | null
  handleCollectReward: () => Promise<void>
  handleRetry: () => Promise<void>
}

export const PointOfInterestRewardControls: FC<
  PointOfInterestRewardControlsProps
> = ({
  isSaving,
  saveError,
  isAvailable,
  cooldownRemainingMs,
  remainingTime,
  rewards,
  handleCollectReward,
  handleRetry
}) => {
  const numberFormatter = new Intl.NumberFormat(getTextLocale())

  return (
    <div className="point-of-interest-screen-reward">
      {rewards && (
        <div
          className="point-of-interest-screen-reward-result"
          role="status"
          aria-label={getTexts('GAME_POI_REWARDS_RECEIVED_LABEL')}
        >
          <strong>
            {getTexts('GAME_POI_REWARD_EXPERIENCE', {
              '{{COUNT}}': numberFormatter.format(rewards.experience)
            })}
          </strong>
          {rewards.dailyBonus > 0 && (
            <strong>
              {getTexts('GAME_POI_REWARD_DAILY_BONUS', {
                '{{COUNT}}': numberFormatter.format(rewards.dailyBonus)
              })}
            </strong>
          )}
          {rewards.digitalEnergy > 0 && (
            <strong>
              {getTexts('GAME_POI_REWARD_DIGITAL_ENERGY', {
                '{{COUNT}}': numberFormatter.format(rewards.digitalEnergy)
              })}
            </strong>
          )}
        </div>
      )}
      <AsyncOperationFeedback
        isSaving={isSaving}
        savingMessage={getTexts('GAME_POI_SAVING')}
        errorMessage={saveError}
        retryLabel={getTexts('GAME_POI_RETRY')}
        onRetry={handleRetry}
      />
      {!isSaving && !saveError && (
        <Button
          type="button"
          className="point-of-interest-screen-collect-button"
          disabled={!isAvailable}
          onClick={handleCollectReward}
        >
          {isAvailable
            ? getTexts('GAME_POI_COLLECT_REWARD')
            : cooldownRemainingMs > 0
              ? getTexts('GAME_POI_COOLDOWN_REMAINING', {
                  '{{TIME}}': remainingTime
                })
              : getTexts('GAME_POI_STATUS_UNAVAILABLE')}
        </Button>
      )}
    </div>
  )
}
