import type { FC } from 'react'

import { Button } from '../../../../../DesignSystem/Button'
import { AsyncOperationFeedback } from '../../../../Global/AsyncOperationFeedback'

import { getTexts } from '../../../../../Helpers/Language'

import './PointOfInterestRewardControls.style.css'

type PointOfInterestRewardControlsProps = {
  isSaving: boolean
  saveError: string | null
  isAvailable: boolean
  cooldownRemainingMs: number
  remainingTime: string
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
  handleCollectReward,
  handleRetry
}) => {
  return (
    <div className="point-of-interest-screen-reward">
      <AsyncOperationFeedback
        isSaving={isSaving}
        savingMessage={getTexts('GAME_POI_SAVING')}
        errorMessage={saveError}
        retryLabel={getTexts('GAME_POI_RETRY')}
        onRetry={handleRetry}
      />
      {!saveError && (
        <Button
          type="button"
          className="point-of-interest-screen-collect-button"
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
