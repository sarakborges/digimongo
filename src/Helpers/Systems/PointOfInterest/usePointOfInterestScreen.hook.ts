import { useEffect, useRef, useState } from 'react'

import { useIsMutating } from '@tanstack/react-query'

import type {
  AccessPointInteractionResult,
  PointOfInterest
} from '../../../Types'
import { getTexts } from '../../Language'

type UsePointOfInterestScreenProps = {
  point: PointOfInterest | null
  onCollectReward: (
    idempotencyKey: string
  ) => Promise<AccessPointInteractionResult>
}

export function usePointOfInterestScreen({
  point,
  onCollectReward
}: UsePointOfInterestScreenProps) {
  const [now, setNow] = useState(() => Date.now())
  const [saveError, setSaveError] = useState<string | null>(null)
  const [collectedCooldownUntil, setCollectedCooldownUntil] = useState(
    () => point?.cooldownUntil ?? 0
  )
  const pendingIdempotencyKey = useRef<string | null>(null)
  const isSavingRef = useRef(false)
  const isSaving =
    useIsMutating({ mutationKey: ['player-cloud', 'access-point'] }) > 0
  const cooldownUntil = Math.max(
    point?.cooldownUntil ?? 0,
    collectedCooldownUntil
  )
  const cooldownRemainingMs = Math.max(cooldownUntil - now, 0)
  const isCoolingDown = cooldownRemainingMs > 0

  useEffect(() => {
    if (!isCoolingDown) return

    const interval = window.setInterval(() => setNow(Date.now()), 1000)

    return () => window.clearInterval(interval)
  }, [isCoolingDown])

  useEffect(() => {
    pendingIdempotencyKey.current = null
    setCollectedCooldownUntil(point?.cooldownUntil ?? 0)
  }, [point?.id])

  useEffect(() => {
    setCollectedCooldownUntil((current) =>
      Math.max(current, point?.cooldownUntil ?? 0)
    )
  }, [point?.cooldownUntil])

  const handleCollectReward = async () => {
    if (!point || isSavingRef.current) return

    isSavingRef.current = true
    setSaveError(null)
    const idempotencyKey =
      pendingIdempotencyKey.current ?? window.crypto.randomUUID()
    pendingIdempotencyKey.current = idempotencyKey

    try {
      const result = await onCollectReward(idempotencyKey)
      setCollectedCooldownUntil(result.cooldownUntil)
      setNow(Date.now())
      pendingIdempotencyKey.current = null
    } catch (error) {
      console.error('Could not save Access Point reward.', error)
      setSaveError(getTexts('GAME_POI_SAVE_ERROR'))
    } finally {
      isSavingRef.current = false
    }
  }

  return {
    cooldownRemainingMs,
    isAvailable: Boolean(point?.available && !isCoolingDown),
    isSaving,
    saveError,
    handleCollectReward
  }
}
