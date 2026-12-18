import { useCallback, useEffect, useRef, useState } from 'react'

import {
  getPlayerCloudState,
  performPlayerFriendsAction,
  subscribePlayerCloudState
} from '../PlayerCloud/playerCloudStore.helper'
import type { PlayerFriendsRealtimeAction } from '../WorldRealtime/playerFriendsRealtime.helper'

export function usePlayerFriends() {
  const [friends, setFriends] = useState(
    () => getPlayerCloudState()?.friends ?? null
  )
  const [isBusy, setIsBusy] = useState(false)
  const isBusyRef = useRef(false)

  useEffect(
    () =>
      subscribePlayerCloudState(() => {
        setFriends(getPlayerCloudState()?.friends ?? null)
      }),
    []
  )

  const runAction = useCallback(
    async (
      action: Exclude<PlayerFriendsRealtimeAction, 'list'>,
      body: Record<string, string> = {}
    ): Promise<boolean> => {
      if (isBusyRef.current) return false

      isBusyRef.current = true
      setIsBusy(true)

      try {
        await performPlayerFriendsAction(action, body)
        return true
      } finally {
        isBusyRef.current = false
        setIsBusy(false)
      }
    },
    []
  )

  return {
    friends,
    isBusy,
    sendFriendRequest: (friendCode: string) =>
      runAction('send', { friendCode }),
    acceptFriendRequest: (requestId: string) =>
      runAction('accept', { requestId }),
    rejectFriendRequest: (requestId: string) =>
      runAction('reject', { requestId }),
    cancelFriendRequest: (requestId: string) =>
      runAction('cancel', { requestId }),
    removeFriend: (friendshipId: string) =>
      runAction('remove', { friendshipId })
  }
}
