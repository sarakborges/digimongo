import { type FC, useEffect, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FaXmark } from 'react-icons/fa6'
import type { PointOfInterest } from '../../../../Types'
import { getTexts } from '../../../../Helpers/Language'
import { FirstVisitIntroductionModal } from '../FirstVisitIntroductionModal'
import { PointOfInterestHeader } from '../PointOfInterestHeader'

import './PointOfInterestScreen.style.css'

function formatCooldownRemaining(milliseconds: number): string {
  const totalSeconds = Math.ceil(milliseconds / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return [String(minutes).padStart(2, '0'), String(seconds).padStart(2, '0')].join(':')
}

type PointOfInterestScreenProps = {
  point: PointOfInterest
  showIntroduction: boolean
  onCollectReward: () => void
  onDismissIntroduction: () => void
  onClose: () => void
}

export const PointOfInterestScreen: FC<PointOfInterestScreenProps> = ({
  point,
  showIntroduction,
  onCollectReward,
  onDismissIntroduction,
  onClose
}) => {
  const [now, setNow] = useState(() => Date.now())
  const cooldownRemainingMs = Math.max((point.cooldownUntil ?? 0) - now, 0)
  const isCoolingDown = cooldownRemainingMs > 0

  useEffect(() => {
    if (!isCoolingDown) return

    const interval = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(interval)
  }, [isCoolingDown])

  const isAvailable = point.available && !isCoolingDown
  const remainingTime = formatCooldownRemaining(cooldownRemainingMs)
  const handleCollectReward = () => {
    setNow(Date.now())
    onCollectReward()
  }

  return (
    <section
      className="point-of-interest-screen game-screen-surface"
      aria-label={getTexts('GAME_POI_SCREEN_LABEL', { '{{NAME}}': point.name })}
    >
      <PointOfInterestHeader point={point} />
      <div className="point-of-interest-screen-reward">
        <Button
          type="button"
          className="point-of-interest-screen-collect-button"
          disabled={!isAvailable}
          onClick={handleCollectReward}
        >
          {isAvailable
            ? getTexts('GAME_POI_COLLECT_REWARD')
            : cooldownRemainingMs > 0
              ? getTexts('GAME_POI_COOLDOWN_REMAINING', { '{{TIME}}': remainingTime })
              : getTexts('GAME_POI_STATUS_UNAVAILABLE')}
        </Button>
      </div>
      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={getTexts('GAME_POI_BACK_LABEL')}
        title={getTexts('GAME_POI_BACK_LABEL')}
        onClick={onClose}
      >
        <FaXmark aria-hidden="true" />
      </Button>
      {showIntroduction && (
        <FirstVisitIntroductionModal
          title={getTexts('GAME_POI_INTRODUCTION_TITLE')}
          description={getTexts('GAME_POI_INTRODUCTION_DESCRIPTION')}
          onContinue={onDismissIntroduction}
        />
      )}
    </section>
  )
}
