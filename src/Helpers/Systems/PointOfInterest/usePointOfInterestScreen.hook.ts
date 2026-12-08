import { useEffect, useState } from 'react'

import type { PointOfInterest } from '../../../Types'
import { formatCooldownRemaining } from './formatCooldownRemaining.helper'

type UsePointOfInterestScreenProps = {
  point: PointOfInterest
  onCollectReward: () => void
}

export function usePointOfInterestScreen({
  point,
  onCollectReward
}: UsePointOfInterestScreenProps) {
  const [now, setNow] = useState(() => Date.now())
  const [imageFailed, setImageFailed] = useState(false)
  const cooldownRemainingMs = Math.max((point.cooldownUntil ?? 0) - now, 0)
  const isCoolingDown = cooldownRemainingMs > 0

  useEffect(() => {
    if (!isCoolingDown) return

    const interval = window.setInterval(() => setNow(Date.now()), 1000)

    return () => window.clearInterval(interval)
  }, [isCoolingDown])

  useEffect(() => {
    setImageFailed(false)
  }, [point.id, point.imageUrl])

  const handleCollectReward = () => {
    setNow(Date.now())
    onCollectReward()
  }

  return {
    imageFailed,
    cooldownRemainingMs,
    isAvailable: point.available && !isCoolingDown,
    remainingTime: formatCooldownRemaining(cooldownRemainingMs),
    handleCollectReward,
    handleImageError: () => setImageFailed(true)
  }
}
