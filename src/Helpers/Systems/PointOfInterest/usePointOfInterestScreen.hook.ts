import { useEffect, useRef, useState } from 'react'

import type { PointOfInterest } from '../../../Types'
import { getTexts } from '../../Language'
import { formatCooldownRemaining } from './formatCooldownRemaining.helper'

type UsePointOfInterestScreenProps = {
  point: PointOfInterest
  onCollectReward: (idempotencyKey: string) => Promise<number | null>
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
  const pendingIdempotencyKey = useRef<string | null>(null)
  const isSavingRef = useRef(false)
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

  useEffect(() => {
    pendingIdempotencyKey.current = null
  }, [point.id])

  const handleCollectReward = async () => {
    if (isSavingRef.current) return

    isSavingRef.current = true
    setIsSaving(true)
    setSaveError(null)
    const idempotencyKey =
      pendingIdempotencyKey.current ?? window.crypto.randomUUID()
    pendingIdempotencyKey.current = idempotencyKey

    try {
      const savedCooldown = await onCollectReward(idempotencyKey)

      if (!savedCooldown) {
        throw new Error(getTexts('GAME_POI_SAVE_ERROR'))
      }

      setLocalCooldownUntil(savedCooldown)
      setNow(Date.now())
      pendingIdempotencyKey.current = null
    } catch (error) {
      console.error('Could not save Access Point reward.', error)
      setSaveError(
        error instanceof Error
          ? error.message
          : getTexts('GAME_POI_SAVE_ERROR')
      )
    } finally {
      isSavingRef.current = false
      setIsSaving(false)
    }
  }

  const handleRetry = async () => {
    if (isSavingRef.current) return

    isSavingRef.current = true
    setIsSaving(true)
    setSaveError(null)
    const idempotencyKey =
      pendingIdempotencyKey.current ?? window.crypto.randomUUID()
    pendingIdempotencyKey.current = idempotencyKey

    try {
      const savedCooldown = await onCollectReward(idempotencyKey)

      if (!savedCooldown) {
        throw new Error(getTexts('GAME_POI_SAVE_ERROR'))
      }

      setLocalCooldownUntil(savedCooldown)
      setNow(Date.now())
      pendingIdempotencyKey.current = null
    } catch (error) {
      console.error('Could not retry Access Point reward save.', error)
      setSaveError(
        error instanceof Error
          ? error.message
          : getTexts('GAME_POI_SAVE_ERROR')
      )
    } finally {
      isSavingRef.current = false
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
