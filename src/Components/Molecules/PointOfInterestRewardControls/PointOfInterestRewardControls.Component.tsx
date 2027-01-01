import type { FC } from 'react'

import type { PointOfInterestRewardControlsProps } from './PointOfInterestRewardControls.Type'

import { getTexts } from '@/Helpers/Language/Index'
import { formatCooldownRemaining } from '@/Helpers/Systems/PointOfInterest/FormatCooldownRemaining.Helper'

import { Button } from '@/DesignSystem/Button/Index'

import { AsyncOperationFeedback } from '@/Components/Molecules/AsyncOperationFeedback/Index'

import './PointOfInterestRewardControls.Style.css'

export const PointOfInterestRewardControls: FC<
  PointOfInterestRewardControlsProps
> = ({
  isSaving,
  saveError,
  isAvailable,
  cooldownRemainingMs,
  handleCollectReward
}) => {
  const remainingTime = formatCooldownRemaining(cooldownRemainingMs)

  return (
    <div className="point-of-interest-screen-reward">
      <AsyncOperationFeedback
        isSaving={isSaving}
        errorMessage={saveError}
        retryLabel={getTexts('GAME_POI_RETRY')}
        onRetry={handleCollectReward}
      />
      {!saveError && (
        <Button
          type="button"
          fullWidth
          variant={isAvailable ? 'primary' : 'violet'}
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
