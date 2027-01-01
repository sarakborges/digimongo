import type { FC } from 'react'

import { formatCooldownRemaining } from '@/Helpers/Systems/PointOfInterest/FormatCooldownRemaining.Helper'
import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import { AsyncOperationFeedback } from '@/Components/molecules/AsyncOperationFeedback/Index'
import '@/Components/molecules/PointOfInterestRewardControls/PointOfInterestRewardControls.style.css'
import type { PointOfInterestRewardControlsProps } from '@/Components/molecules/PointOfInterestRewardControls/PointOfInterestRewardControls.type'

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
