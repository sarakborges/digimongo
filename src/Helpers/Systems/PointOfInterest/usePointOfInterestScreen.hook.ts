import { useEffect, useRef, useState } from 'react'

import type { PointOfInterest } from '../../../Types'
import { flushPlayerCloudChanges } from '../PlayerCloud/playerCloudStore.helper'
import { formatCooldownRemaining } from './formatCooldownRemaining.helper'

import { POINT_OF_INTEREST_COOLDOWN_MS } from '../../../Constants/Game.constants'

type UsePointOfInterestScreenProps = {
  point: PointOfInterest
  onCollectReward: () => Promise<number | null>
}

export function usePointOfInterestScreen({
  point,
  onCollectReward
}: UsePointOfInterestScreenProps) {
  const [now, setNow] = useState(() => Date.now())
  const [imageFailed, setImageFailed] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [localCooldownUntil, setLocalCooldownUntil] = useState(0)
  const pendingCooldownUntilRef = useRef(0)
  const cooldownUntil = Math.max(point.cooldownUntil ?? 0, localCooldownUntil)
  const cooldownRemainingMs = Math.max(cooldownUntil - now, 0)
  const isCoolingDown = cooldownRemainingMs > 0

  useEffect(() => {
    if (!isCoolingDown) return

    const interval = window.setInterval(() => setNow(Date.now()), 1000)

    return () => window.clearInterval(interval)
  }, [isCoolingDown])

  useEffect(() => {
    setImageFailed(false)
  }, [point.id, point.imageUrl])

  const handleCollectReward = async () => {
    if (isSaving) return

    setIsSaving(true)
    setSaveError(null)
    pendingCooldownUntilRef.current = Date.now() + POINT_OF_INTEREST_COOLDOWN_MS

    try {
      const savedCooldown = await onCollectReward()
      if (!savedCooldown) {
        throw new Error('Access Point reward was not saved.')
      }
      setLocalCooldownUntil(savedCooldown)
      setNow(Date.now())
    } catch (error) {
      console.error('Could not save Access Point reward.', error)
      setSaveError(
        error instanceof Error
          ? error.message
          : 'Não foi possível salvar a recompensa.'
      )
    } finally {
      setIsSaving(false)
    }
  }

  const handleRetry = async () => {
    if (isSaving) return

    setIsSaving(true)
    setSaveError(null)

    try {
      await flushPlayerCloudChanges()
      setLocalCooldownUntil(pendingCooldownUntilRef.current)
      setNow(Date.now())
    } catch (error) {
      console.error('Could not retry Access Point reward save.', error)
      setSaveError(
        error instanceof Error
          ? error.message
          : 'Não foi possível salvar a recompensa.'
      )
    } finally {
      setIsSaving(false)
    }
  }

  return {
    imageFailed,
    cooldownRemainingMs,
    isAvailable: point.available && !isCoolingDown,
    isSaving,
    saveError,
    remainingTime: formatCooldownRemaining(cooldownRemainingMs),
    handleCollectReward,
    handleRetry,
    handleImageError: () => setImageFailed(true)
  }
}
