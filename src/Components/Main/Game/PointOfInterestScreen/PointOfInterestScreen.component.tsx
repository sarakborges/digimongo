import { type FC, useEffect, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import {
  PointOfInterestImageAttribution
} from '../PointOfInterestImageAttribution'
import type { PointOfInterest } from '../../../../Types'
import { FaXmark } from 'react-icons/fa6'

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
  onCollectReward: () => void
  onClose: () => void
}

export const PointOfInterestScreen: FC<PointOfInterestScreenProps> = ({
  point,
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

  const isAvailable = point.available¶»§q«^