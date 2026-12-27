import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import { AsyncOperationFeedback } from '@/Components/Global/AsyncOperationFeedback'
import '@/Components/Main/Game/PointOfInterestScreen/PointOfInterestRewardControls/PointOfInterestRewardControls.style.css'
import type { PointOfInterestRewardControlsProps } from '@/Components/Main/Game/PointOfInterestScreen/PointOfInterestRewardControls/PointOfInterestRewardControls.type'

export const PointOfInterestRewardControls: FC<
  PointOfInterestRewardControlsProps
> = ({
  isSaving,
  saveError,
  isAvailable,
  cooldownRemainingMs,
  remainingTime,
  handleCollectReward,
  handleRetry
}) => {
  return (
    <div className="point-of-interest-screen-reward">
      <AsyncOperationFeedback
        isSaving={isSaving}
        errorMessage={saveError}
        retryLabel={getTexts('GAME_POI_RETRY')}
        onRetry={handleRetry}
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
