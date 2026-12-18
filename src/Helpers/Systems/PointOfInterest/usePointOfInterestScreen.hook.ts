import { useEffect, useRef, useState } from 'react'

import { ITEM_CATALOG } from '../../../GameData/Items'
import type {
  AccessPointInteractionResult,
  PointOfInterest
} from '../../../Types'
import { getTextLocale, getTexts } from '../../Language'
import { formatCooldownRemaining } from './formatCooldownRemaining.helper'

type UsePointOfInterestScreenProps = {
  point: PointOfInterest
  onCollectReward: (
    idempotencyKey: string
  ) => Promise<AccessPointInteractionResult>
  onToast: (message: string) => void
}

export function usePointOfInterestScreen({
  point,
  onCollectReward,
  onToast
}: UsePointOfInterestScreenProps) {
  const [now, setNow] = useState(() => Date.now())
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const pendingIdempotencyKey = useRef<string | null>(null)
  const isSavingRef = useRef(false)
  const cooldownUntil = point.cooldownUntil ?? 0
  const cooldownRemainingMs = Math.max(cooldownUntil - now, 0)
  const isCoolingDown = cooldownRemainingMs > 0

  useEffect(() => {
    if (!isCoolingDown) return

    const interval = window.setInterval(() => setNow(Date.now()), 1000)

    return () => window.clearInterval(interval)
  }, [isCoolingDown])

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
      const result = await onCollectReward(idempotencyKey)
      const numberFormatter = new Intl.NumberFormat(getTextLocale())

      const notifiedRewards = new Set<string>()
      const notifyReward = (message: string) => {
        if (notifiedRewards.has(message)) return

        notifiedRewards.add(message)
        onToast(message)
      }

      if (result.rewards.experience > 0) {
        notifyReward(
          getTexts('GAME_POI_REWARD_EXPERIENCE', {
            '{{COUNT}}': numberFormatter.format(result.rewards.experience)
          })
        )
      }

      if (result.rewards.dailyBonus > 0) {
        notifyReward(
          getTexts('GAME_POI_REWARD_DAILY_BONUS', {
            '{{COUNT}}': numberFormatter.format(result.rewards.dailyBonus)
          })
        )
      }

      if (result.rewards.digitalEnergy > 0) {
        notifyReward(
          getTexts('GAME_POI_REWARD_DIGITAL_ENERGY', {
            '{{COUNT}}': numberFormatter.format(result.rewards.digitalEnergy)
          })
        )
      }

      result.rewards.items.forEach((reward) => {
        const item = ITEM_CATALOG.find(
          (catalogItem) => catalogItem.id === reward.itemId
        )

        if (!item || reward.quantity <= 0) return

        notifyReward(
          getTexts('GAME_POI_REWARD_ITEM', {
            '{{COUNT}}': numberFormatter.format(reward.quantity),
            '{{NAME}}': item.name.toUpperCase()
          })
        )
      })

      setNow(Date.now())
      pendingIdempotencyKey.current = null
    } catch (error) {
      console.error('Could not save Access Point reward.', error)
      setSaveError(getTexts('GAME_POI_SAVE_ERROR'))
    } finally {
      isSavingRef.current = false
      setIsSaving(false)
    }
  }

  return {
    cooldownRemainingMs,
    isAvailable: point.available && !isCoolingDown,
    isSaving,
    saveError,
    remainingTime: formatCooldownRemaining(cooldownRemainingMs),
    handleCollectReward,
    handleRetry: handleCollectReward
  }
}
