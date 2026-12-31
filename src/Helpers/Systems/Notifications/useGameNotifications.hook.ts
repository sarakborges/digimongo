import { useEffect, useRef } from 'react'

import { getPlayerExperienceProgress } from '@/Helpers/Progression/getPlayerExperienceProgress.helper'
import { useGameNotificationsStore } from '@/stores/gameNotifications.store'

import type { UseGameNotificationsProps } from './UseGameNotifications.type'
import { useGameNotificationEventListeners } from './useGameNotificationEventListeners.hook'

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
