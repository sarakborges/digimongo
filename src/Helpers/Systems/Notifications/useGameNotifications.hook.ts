import { useCallback, useEffect, useRef, useState } from 'react'

import type { GameNotification, GameToast } from '../../../Types'
import { getPlayerExperienceProgress } from '../../Progression/getPlayerExperienceProgress.helper'
import { PLAYER_CLOUD_REQUEST_FAILED_EVENT } from '../PlayerCloud/requestPlayerCloud.helper'
import { getGameNotificationToastMessages } from './getGameNotificationToastMessages.helper'
import type { UseGameNotificationsProps } from './useGameNotifications.type'

import {
  FRIEND_REQUEST_RECEIVED_EVENT,
  FRIEND_REQUEST_STATUS_EVENT
} from '../../../Constants/Friends.constants'

export function useGameNotifications({ profile }: UseGameNotificationsProps) {
  const previousPlayerLevelRef = useRef<number | null>(null)
  const gameToastIdRef = useRef(0)

  const [levelUpLevel, setLevelUpLevel] = useState<number | null>(null)
  const [gameToasts, setGameToasts] = useState<GameToast[]>([])

  const enqueueGameToast = useCallback((message: string) => {
    gameToastIdRef.current += 1
    const id = gameToastIdRef.current

    setGameToasts((currentToasts) => [...currentToasts, { id, message }])
  }, [])

  const notifyGameEvent = useCallback(
    (notification: GameNotification) => {
      getGameNotificationToastMessages(notification).forEach(enqueueGameToast)
    },
    [enqueueGameToast]
  )

  const dismissGameToast = useCallback((toastId: number) => {
    setGameToasts((currentToasts) =>
      currentToasts.filter(({ id }) => id !== toastId)
    )
  }, [])

  const dismissLevelUp = useCallback(() => {
    setLevelUpLevel(null)
  }, [])

  useEffect(() => {
    const handleRequestFailed = (event: Event) => {
      const detail = (event as CustomEvent<{ message?: string }>).detail
      notifyGameEvent({
        type: 'request-failed',
        message: detail.message
      })
    }
    const handleFriendRequestReceived = (event: Event) => {
      const detail = (event as CustomEvent<{ requesterName?: string }>).detail
      notifyGameEvent({
        type: 'friend-request-received',
        requesterName: detail.requesterName
      })
    }
    const handleFriendRequestStatus = (event: Event) => {
      const detail = (event as CustomEvent<{ status?: string }>).detail
      if (
        detail.status === 'accepted' ||
        detail.status === 'rejected' ||
        detail.status === 'cancelled' ||
        detail.status === 'removed'
      ) {
        notifyGameEvent({
          type: 'friend-request-status',
          status: detail.status
        })
      }
    }

    window.addEventListener(
      PLAYER_CLOUD_REQUEST_FAILED_EVENT,
      handleRequestFailed
    )
    window.addEventListener(
      FRIEND_REQUEST_RECEIVED_EVENT,
      handleFriendRequestReceived
    )
    window.addEventListener(
      FRIEND_REQUEST_STATUS_EVENT,
      handleFriendRequestStatus
    )

    return () => {
      window.removeEventListener(
        PLAYER_CLOUD_REQUEST_FAILED_EVENT,
        handleRequestFailed
      )
      window.removeEventListener(
        FRIEND_REQUEST_RECEIVED_EVENT,
        handleFriendRequestReceived
      )
      window.removeEventListener(
        FRIEND_REQUEST_STATUS_EVENT,
        handleFriendRequestStatus
      )
    }
  }, [notifyGameEvent])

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
