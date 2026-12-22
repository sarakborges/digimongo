import { useCallback, useEffect, useState } from 'react'

import type {
  PlayerFriendGiftActionResult,
  PlayerFriendProfile
} from '../../../Types'
import {
  getPlayerCloudAccessToken,
  getPlayerCloudApiBaseUrl,
  performPlayerFriendGiftAction
} from '../PlayerCloud'
import { requestPlayerCloud } from '../PlayerCloud/requestPlayerCloud.helper'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isDailyStreak(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.lastDate === 'string' &&
    typeof value.days === 'number'
  )
}

function isFriendProfile(value: unknown): value is PlayerFriendProfile {
  if (!isRecord(value) || !isRecord(value.dailyStreaks)) return false

  return (
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.experience === 'number' &&
    typeof value.availableGifts === 'number' &&
    isDailyStreak(value.dailyStreaks.captures) &&
    isDailyStreak(value.dailyStreaks.accessPoints) &&
    (value.giftStatus === 'none' ||
      value.giftStatus === 'sent' ||
      value.giftStatus === 'received' ||
      value.giftStatus === 'sent-today')
  )
}

export function usePlayerFriendProfile(friendId: string) {
  const [profile, setProfile] = useState<PlayerFriendProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isBusy, setIsBusy] = useState(false)
  const [hasError, setHasError] = useState(false)

  const requestProfile = useCallback(async () => {
    const baseUrl = getPlayerCloudApiBaseUrl()
    const token = getPlayerCloudAccessToken()
    if (!baseUrl || !token) {
      throw new Error('A sessão autenticada do jogador não foi encontrada.')
    }

    const result = await requestPlayerCloud({
      baseUrl,
      token,
      path: '/api/players/friends/' + encodeURIComponent(friendId) + '/profile'
    })
    if (!isFriendProfile(result)) {
      throw new Error('O servidor retornou um perfil de amigo inválido.')
    }
    return result
  }, [friendId])

  const reload = useCallback(async () => {
    setIsLoading(true)
    try {
      setProfile(await requestProfile())
      setHasError(false)
    } catch {
      setHasError(true)
    } finally {
      setIsLoading(false)
    }
  }, [requestProfile])

  useEffect(() => {
    let active = true
    setIsLoading(true)
    requestProfile()
      .then((result) => {
        if (active) {
          setProfile(result)
          setHasError(false)
        }
      })
      .catch(() => {
        if (active) setHasError(true)
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => {
      active = false
    }
  }, [requestProfile])

  const runGiftAction = useCallback(
    async (action: 'send' | 'open'): Promise<PlayerFriendGiftActionResult> => {
      setIsBusy(true)
      try {
        const result = await performPlayerFriendGiftAction(friendId, action)
        setProfile((current) =>
          current
            ? {
                ...current,
                availableGifts:
                  action === 'send' && typeof result.availableGifts === 'number'
                    ? result.availableGifts
                    : current.availableGifts,
                giftStatus: action === 'send' ? 'sent' : 'sent-today'
              }
            : current
        )
        await reload()
        return result
      } finally {
        setIsBusy(false)
      }
    },
    [friendId, reload]
  )

  return {
    profile,
    isLoading,
    isBusy,
    hasError,
    sendGift: () => runGiftAction('send'),
    openGift: () => runGiftAction('open')
  }
}
