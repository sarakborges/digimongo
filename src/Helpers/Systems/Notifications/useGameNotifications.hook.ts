import { useCallback, useEffect, useRef, useState } from 'react'

import type {
  AccessPointInteractionResult,
  DigimonDecomposeActionResult,
  GameToast,
  PlayerProfile
} from '../../../Types'

import {
  FRIEND_REQUEST_RECEIVED_EVENT,
  FRIEND_REQUEST_STATUS_EVENT
} from '../../../Constants/Friends.constants'

import { getTexts } from '../../Language'
import {
  getPlayerExperienceProgress
} from '../../Progression/getPlayerExperienceProgress.helper'
import {
  PLAYER_CLOUD_REQUEST_FAILED_EVENT
} from '../PlayerCloud/requestPlayerCloud.helper'
import {
  getAccessPointRewardToastMessages
} from './getAccessPointRewardToastMessages.helper'
import {
  getDigimonDecomposeRewardToastMessages
} from './getDigimonDecomposeRewardToastMessages.helper'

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

  const notifyAccessPointRewards = useCallback(
    (result: AccessPointInteractionResult) => {
      getAccessPointRewardToastMessages(result).forEach(enqueueGameToast)
    },
    [enqueueGameToast]
  )
  const notifyDecomposeRewards = useCallback(
    (result: DigimonDecomposeActionResult) => {
      getDigimonDecomposeRewardToastMessages(result).forEach(enqueueGameToast)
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
    const handleRequestFailed = () => {
      enqueueGameToast(getTexts('GAME_REQUEST_FAILED_TOAST'))
    }
    const handleFriendRequestReceived = (event: Event) => {
      const detail = (event as CustomEvent<{ requesterName?: string }>).detail
      enqueueGameToast(
        getTexts('GAME_FRIENDS_NEW_REQUEST_TOAST', {
          '{{NAME}}':
            detail.requesterName || getTexts('GAME_FRIENDS_UNKNOWN_PLAYER')
        })
      )
    }
    const handleFriendRequestStatus = (event: Event) => {
      const detail = (event as CustomEvent<{ status?: string }>).detail
      if (detail.status === 'accepted') {
        enqueueGameToast(
          getTexts('GAME_FRIENDS_REQUEST_ACCEPTED_NOTIFICATION')
        )
      } else if (detail.status === 'rejected') {
        enqueueGameToast(
          getTexts('GAME_FRIENDS_REQUEST_REJECTED_NOTIFICATION')
        )
      } else if (detail.status === 'cancelled') {
        enqueueGameToast(
          getTexts('GAME_FRIENDS_REQUEST_CANCELLED_NOTIFICATION')
        )
      } else if (detail.status === 'removed') {
        enqueueGameToast(getTexts('GAME_FRIENDS_REMOVED_NOTIFICATION'))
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
  }, [enqueueGameToast])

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
    enqueueGameToast,
    notifyAccessPointRewards,
    notifyDecomposeRewards
  }
}
