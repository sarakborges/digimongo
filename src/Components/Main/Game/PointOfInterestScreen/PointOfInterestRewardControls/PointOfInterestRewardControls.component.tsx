import type { FC } from 'react'

import { Button } from '../../../../../DesignSystem/Button'
import { FaRotate } from 'react-icons/fa6'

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
}) => (
  <div className="point-of-interest-screen-reward">
    {isSaving && (
      <div className="point-of-interest-screen-save-state" role="status">
        <span className="point-of-interest-screen-spinner" aria-hidden="true" />
        <span>{getTexts('GAME_POI_SAVING')}</span>
      </div>
    )}
    {saveError && !isSaving && (
      <div className="point-of-interest-screen-save-error" role="alert">
        <p>{saveError}</p>
        <Button
          type="button"
          className="point-of-interest-screen-retry-button"
          aria-label={getTexts('GAME_POI_RETRY')}
          title={getTexts('GAME_POI_RETRY')}
          onClick={handleRetry}
        >
          <FaRotate aria-hidden="true" />
        </Button>
      </div>
    )}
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
