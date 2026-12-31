import { useEffect, useRef } from 'react'

import { getPlayerExperienceProgress } from '@/Helpers/Progression/getPlayerExperienceProgress.helper'
import { useGameNotificationsStore } from '@/stores/gameNotifications.store'

import type { UseGameNotificationsProps } from './useGameNotifications.type'
import { useGameNotificationEventListeners } from './useGameNotificationEventListeners.hook'

export function useGameNotifications({ profile }: UseGameNotificationsProps) {
  const previousPlayerLevelRef = useRef<number | null>(null)
  const gameToasts = useGameNotificationsStore((state) => state.gameToasts)
  const dismissGameToast = useGameNotificationsStore(
    (state) => state.dismissGameToast
  )
  const levelUpLevel = useGameNotificationsStore((state) => state.levelUpLevel)
  const dismissLevelUp = useGameNotificationsStore(
    (state) => state.dismissLevelUp
  )
  const setLevelUpLevel = useGameNotificationsStore(
    (state) => state.setLevelUpLevel
  )
  const notifyGameEvent = useGameNotificationsStore(
    (state) => state.notifyGameEvent
  )
  const reset = useGameNotificationsStore((state) => state.reset)

  useGameNotificationEventListeners(notifyGameEvent)

  useEffect(() => () => reset(), [reset])

  useEffect(() => {
    if (!profile) {
      previousPlayerLevelRef.current = null
      return
    }

    const currentLevel = getPlayerExperienceProgress(profile.experience).level
    const previousLevel = previousPlayerLevelRef.current

    if (previousLevel !== null && currentLevel > previousLevel) {
      setLevelUpLevel(currentLevel)
    }

    previousPlayerLevelRef.current = currentLevel
  }, [profile?.experience, setLevelUpLevel])

  return {
    gameToasts,
    dismissGameToast,
    levelUpLevel,
    dismissLevelUp,
    notifyGameEvent
  }
}
