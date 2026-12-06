import { type FC, useEffect, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { PointOfInterest } from '../../../../Types'
import { FaArrowLeft } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './PointOfInterestScreen.style.css'

function formatCooldownRemaining(milliseconds: number): string {
  const totalSeconds = Math.ceil(milliseconds / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return [
    String(minutes).padStart(2, '0'),
    String(seconds).padStart(2, '0')
  ].join(':')
}

type PointOfInterestScreenProps = {
  point: PointOfInterest
  rewardExperience: number
  onCollectReward: () => void
  onClose: () => void
}

export const PointOfInterestScreen: FC<PointOfInterestScreenProps> = ({
  point,
  rewardExperience,
  onCollectReward,
  onClose
}) => {
  const [now, setNow] = useState(() => Date.now())
  const [imageFailed, setImageFailed] = useState(false)

  const cooldownRemainingMs = Math.max((point.cooldownUntil ?? 0) - now, 0)
  const isCoolingDown = cooldownRemainingMs > 0

  useEffect(() => {
    if (!isCoolingDown) {
      return
    }

    const interval = window.setInterval(() => setNow(Date.now()), 1000)

    return () => window.clearInterval(interval)
  }, [isCoolingDown])

  useEffect(() => {
    setImageFailed(false)
  }, [point.id, point.imageUrl])

  const address = [
    point.tags['addr:street'],
    point.tags['addr:housenumber'],
    point.tags['addr:suburb'] ?? point.tags['addr:district'],
    point.tags['addr:city']
  ]
    .filter(Boolean)
    .join(', ')
  const isAvailable = point.available && !isCoolingDown
  const remainingTime = formatCooldownRemaining(cooldownRemainingMs)

  return (
    <section
      className="point-of-interest-screen"
      aria-label={getTexts('GAME_POI_SCREEN_LABEL', {
        '{{NAME}}': point.name
      })}
    >
      {point.imageUrl && !imageFailed && (
        <img
          className="point-of-interest-screen-image"
          src={point.imageUrl}
          alt={point.name}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      )}

      <header className="point-of-interest-screen-header">
        <p className="point-of-interest-screen-eyebrow">
          {getTexts('GAME_POI_CATEGORY_LABEL')}
        </p>
        <h1 className="point-of-interest-screen-title">{point.name}</h1>
      </header>

      <div
        className={`point-of-interest-screen-status point-of-interest-screen-status-${isAvailable ? 'available' : 'unavailable'}`}
        role="status"
      >
        <span className="point-of-interest-screen-status-indicator" />
        {getTexts(
          isAvailable
            ? 'GAME_POI_STATUS_AVAILABLE'
            : 'GAME_POI_STATUS_UNAVAILABLE'
        )}
      </div>

      {address && (
        <dl className="point-of-interest-screen-details">
          <div className="point-of-interest-screen-detail">
            <dt>{getTexts('GAME_POI_ADDRESS_LABEL')}</dt>
            <dd>{address}</dd>
          </div>
        </dl>
      )}

      <div className="point-of-interest-screen-reward">
        <p>
          {getTexts('GAME_POI_REWARD_EXPERIENCE', {
            '{{COUNT}}': String(rewardExperience)
          })}
        </p>
        <Button
          type="button"
          className="point-of-interest-screen-collect-button"
          disabled={!isAvailable}
          onClick={onCollectReward}
        >
          {isAvailable
            ? getTexts('GAME_POI_COLLECT_REWARD')
            : cooldownRemainingMs > 0
              ? getTexts('GAME_POI_COOLDOWN_REMAINING', {
                  '{{TIME}}': remainingTime
                })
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
        <FaArrowLeft aria-hidden="true" />
      </Button>
    </section>
  )
}
