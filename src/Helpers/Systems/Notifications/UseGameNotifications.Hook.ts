import { useEffect, useRef } from 'react'

import { useGameNotificationEventListeners } from './UseGameNotificationEventListeners.Hook'
import type { UseGameNotificationsProps } from './UseGameNotifications.Type'
import { useGameNotificationsStore } from '@/Stores/GameNotifications.Store'

import { getPlayerExperienceProgress } from '@/Helpers/Progression/GetPlayerExperienceProgress.Helper'

export function useGameNotifications({ profile }: UseGameNotificationsProps) {
  const previousPlayerLevelRef = useRef<number | null>(null)
  const setLevelUpLevel = useGameNotificationsStore(
    (state) => state.setLevelUpLevel
  )
  const reset = useGameNotificationsStore((state) => state.reset)
  const notifyGameEvent = useGameNotificationsStore(
    (state) => state.notifyGameEvent
  )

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
}
