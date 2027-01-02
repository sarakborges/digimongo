import { useEffect, useRef, useState } from 'react'

import { collectPointOfInterestReward } from './CollectPointOfInterestReward.Helper'
import type { UsePointOfInterestScreenProps } from './UsePointOfInterestScreen.Type'
import { useGameNotificationsStore } from '@/Stores/GameNotifications.Store'
import { useMutation } from '@tanstack/react-query'

import { getTexts } from '@/Helpers/Language/Index'

export function usePointOfInterestScreen({
  point
}: UsePointOfInterestScreenProps) {
  const [now, setNow] = useState(() => Date.now())
  const [saveError, setSaveError] = useState<string | null>(null)
  const [collectedCooldownUntil, setCollectedCooldownUntil] = useState(
    () => point?.cooldownUntil ?? 0
  )
  const pendingIdempotencyKey = useRef<string | null>(null)
  const isSavingRef = useRef(false)
  const notifyGameEvent = useGameNotificationsStore(
    (state) => state.notifyGameEvent
  )
  const { mutateAsync: collectReward, isPending: isSaving } = useMutation({
    mutationKey: ['player-cloud', 'access-point'],
    mutationFn: ({ idempotencyKey }: { idempotencyKey: string }) => {
      if (!point) throw new Error('No Access Point is selected.')
      return collectPointOfInterestReward(point.id, idempotencyKey)
    }
  })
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
      const result = await collectReward({ idempotencyKey })
      notifyGameEvent({ type: 'access-point-rewards', result })
      const clientNow = Date.now()
      const cooldownRemainingMs = Math.max(
        result.cooldownUntil - result.serverTime,
        0
      )
      setCollectedCooldownUntil(clientNow + cooldownRemainingMs)
      setNow(clientNow)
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
