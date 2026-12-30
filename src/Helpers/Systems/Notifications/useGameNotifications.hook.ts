import { useEffect, useRef, useState } from 'react'

import type { GameToast } from '../../../Types'
import { getPlayerExperienceProgress } from '../../Progression/getPlayerExperienceProgress.helper'
import { usePlayerFriendsStore } from '../Friends/playerFriends.store'
import { useDismissGameToast } from './useDismissGameToast.hook'
import { useDismissLevelUp } from './useDismissLevelUp.hook'
import { useEnqueueGameToast } from './useEnqueueGameToast.hook'
import { useGameNotificationEventListeners } from './useGameNotificationEventListeners.hook'
import type { UseGameNotificationsProps } from './useGameNotifications.type'
import { useNotifyGameEvent } from './useNotifyGameEvent.hook'

export function useGameNotifications({ profile }: UseGameNotificationsProps) {
  const previousPlayerLevelRef = useRef<number | null>(null)
  const gameToastIdRef = useRef(0)

  const [levelUpLevel, setLevelUpLevel] = useState<number | null>(null)
  const [gameToasts, setGameToasts] = useState<GameToast[]>([])

  const enqueueGameToast = useEnqueueGameToast(gameToastIdRef, setGameToasts)
  const notifyGameEvent = useNotifyGameEvent(enqueueGameToast)
  const setFriendNotificationHandler = usePlayerFriendsStore(
    (state) => state.setNotifyGameEvent
  )
  const dismissGameToast = useDismissGameToast(setGameToasts)
  const dismissLevelUp = useDismissLevelUp(setLevelUpLevel)

  useGameNotificationEventListeners(notifyGameEvent)

  useEffect(() => {
    setFriendNotificationHandler(notifyGameEvent)

    return () => setFriendNotificationHandler(() => undefined)
  }, [notifyGameEvent, setFriendNotificationHandler])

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
  }, [profile?.experience])

  return {
    gameToasts,
    dismissGameToast,
    levelUpLevel,
    dismissLevelUp,
    notifyGameEvent
  }
}
