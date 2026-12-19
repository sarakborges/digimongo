import { useCallback, useEffect, useRef, useState } from 'react'

import type {
  AccessPointInteractionResult,
  DigimonDecomposeActionResult,
  GameNotification,
  GameToast,
  PlayerProfile
} from '../../../Types'
import { getTexts } from '../../Language'
import { getPlayerExperienceProgress } from '../../Progression/getPlayerExperienceProgress.helper'
import { PLAYER_CLOUD_REQUEST_FAILED_EVENT } from '../PlayerCloud/requestPlayerCloud.helper'
import { getAccessPointRewardToastMessages } from './getAccessPointRewardToastMessages.helper'
import { getDigimonDecomposeRewardToastMessages } from './getDigimonDecomposeRewardToastMessages.helper'

import {
  FRIEND_REQUEST_RECEIVED_EVENT,
  FRIEND_REQUEST_STATUS_EVENT
} from '../../../Constants/Friends.constants'

type UseGameNotificationsProps = {
  profile: PlayerProfile | null
}

export function useGameNotifications({ profile }: UseGameNotificationsProps) {
  const previousPlayerLevelRef = useRef<number | null>(null)
  const gameToastIdRef = useRef(0)

  const [levelUpLevel, setLevelUpLevel] = useState<number | null>(null)
  const [gameToasts, setGameToasts] = useState<GameToast[]>([])

  const enqueueGameToast = useCallback((message: string) => {
    gameToastIdRef.current += 1
    const id = gameToastIdRef.current

    setGameToasts((currentToasts) => [
      ...currentToasts,
      { id, message: message.toUpperCase() }
    ])
  }, [])

  const notifyGameEvent = useCallback(
    (notification: GameNotification) => {
      switch (notification.type) {
        case 'access-point-rewards':
          getAccessPointRewardToastMessages(notification.result).forEach(
            enqueueGameToast
          )
          break
        case 'digimon-decompose-rewards':
          getDigimonDecomposeRewardToastMessages(notification.result).forEach(
            enqueueGameToast
          )
          break
        case 'friend-request-sent':
          enqueueGameToast(getTexts('GAME_FRIENDS_REQUEST_SENT_TOAST'))
          break
        case 'friend-request-accepted':
          enqueueGameToast(getTexts('GAME_FRIENDS_REQUEST_ACCEPTED_TOAST'))
          break
        case 'friend-request-rejected':
          enqueueGameToast(getTexts('GAME_FRIENDS_REQUEST_REJECTED_TOAST'))
          break
        case 'friend-request-cancelled':
          enqueueGameToast(getTexts('GAME_FRIENDS_REQUEST_REMOVED_TOAST'))
          break
        case 'friend-removed':
          enqueueGameToast(getTexts('GAME_FRIENDS_FRIEND_REMOVED_TOAST'))
          break
        case 'friend-code-copy-result':
          enqueueGameToast(
            getTexts(
              notification.success
                ? 'GAME_FRIENDS_CODE_COPIED_TOAST'
                : 'GAME_FRIENDS_CODE_COPY_FAILED_TOAST'
            )
          )
          break
        case 'friend-request-received':
          enqueueGameToast(
            getTexts('GAME_FRIENDS_NEW_REQUEST_TOAST', {
              '{{NAME}}':
                notification.requesterName ||
                getTexts('GAME_FRIENDS_UNKNOWN_PLAYER')
            })
          )
          break
        case 'friend-request-status':
          if (notification.status === 'accepted') {
            enqueueGameToast(
              getTexts('GAME_FRIENDS_REQUEST_ACCEPTED_NOTIFICATION')
            )
          } else if (notification.status === 'rejected') {
            enqueueGameToast(
              getTexts('GAME_FRIENDS_REQUEST_REJECTED_NOTIFICATION')
            )
          } else if (notification.status === 'cancelled') {
            enqueueGameToast(
              getTexts('GAME_FRIENDS_REQUEST_CANCELLED_NOTIFICATION')
            )
          } else {
            enqueueGameToast(getTexts('GAME_FRIENDS_REMOVED_NOTIFICATION'))
          }
          break
        case 'request-failed':
          enqueueGameToast(
            notification.message?.trim() ||
              getTexts('GAME_REQUEST_FAILED_TOAST')
          )
          break
      }
    },
    [enqueueGameToast]
  )

  const notifyAccessPointRewards = useCallback(
    (result: AccessPointInteractionResult) => {
      notifyGameEvent({ type: 'access-point-rewards', result })
    },
    [notifyGameEvent]
  )
  const notifyDecomposeRewards = useCallback(
    (result: DigimonDecomposeActionResult) => {
      notifyGameEvent({ type: 'digimon-decompose-rewards', result })
    },
    [notifyGameEvent]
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
    const handleRequestFailed = () => {
      notifyGameEvent({ type: 'request-failed' })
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
    notifyGameEvent,
    notifyAccessPointRewards,
    notifyDecomposeRewards
  }
}
