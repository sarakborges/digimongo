import { useCallback, useEffect, useRef, useState } from 'react'

import type { PlayerFriendsState } from '../../../Types'

import {
  getPlayerCloudAccessToken,
  getPlayerCloudApiBaseUrl
} from '../PlayerCloud/playerCloudStore.helper'
import { requestPlayerCloud } from '../PlayerCloud/requestPlayerCloud.helper'

import { FRIENDS_UPDATED_EVENT } from '../../../Constants/Friends.constants'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function normalizeFriendsState(value: unknown): PlayerFriendsState {
  if (
    !isRecord(value) ||
    typeof value.friendCode !== 'string' ||
    !Array.isArray(value.friends) ||
    !Array.isArray(value.sentRequests) ||
    !Array.isArray(value.receivedRequests)
  ) {
    throw new Error('Invalid friends response.')
  }

  return value as unknown as PlayerFriendsState
}

async function requestFriends(path: string, body?: unknown) {
  const baseUrl = getPlayerCloudApiBaseUrl()
  const token = getPlayerCloudAccessToken()

  if (!baseUrl || !token) {
    throw new Error('Authenticated player session is unavailable.')
  }

  return requestPlayerCloud({
    baseUrl,
    token,
    path: '/api/players/friends' + path,
    method: body === undefined ? 'GET' : 'POST',
    body
  })
}

export function usePlayerFriends() {
  const [friends, setFriends] = useState<PlayerFriendsState | null>(null)
  const [isBusy, setIsBusy] = useState(false)
  const isBusyRef = useRef(false)

  const refresh = useCallback(async () => {
    const response = await requestFriends('')
    setFriends(normalizeFriendsState(response))
  }, [])

  const runAction = useCallback(
    async (path: string, body?: unknown): Promise<boolean> => {
      if (isBusyRef.current) return false

      isBusyRef.current = true
      setIsBusy(true)

      try {
        const response = await requestFriends(path, body ?? {})
        setFriends(normalizeFriendsState(response))
        return true
      } finally {
        isBusyRef.current = false
        setIsBusy(false)
      }
    },
    []
  )

  useEffect(() => {
    const handleFriendsUpdated = () => {
      void refresh().catch(() => undefined)
    }

    void refresh().catch(() => undefined)
    window.addEventListener(FRIENDS_UPDATED_EVENT, handleFriendsUpdated)

    return () => {
      window.removeEventListener(FRIENDS_UPDATED_EVENT, handleFriendsUpdated)
    }
  }, [refresh])

  return {
    friends,
    isBusy,
    sendFriendRequest: (friendCode: string) =>
      runAction('/requests', { friendCode }),
    acceptFriendRequest: (requestId: string) =>
      runAction('/requests/' + requestId + '/accept'),
    rejectFriendRequest: (requestId: string) =>
      runAction('/requests/' + requestId + '/reject'),
    cancelFriendRequest: (requestId: string) =>
      runAction('/requests/' + requestId + '/cancel')
  }
}
