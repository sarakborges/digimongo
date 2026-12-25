import { useCallback, useRef, useState } from 'react'

import { performPlayerFriendsAction, usePlayerCloudState } from '../PlayerCloud'
import type { PlayerFriendsRealtimeAction } from '../WorldRealtime/playerFriendsRealtime.helper'

export function usePlayerFriends() {
  const { data: cloudState } = usePlayerCloudState()
  const [isBusy, setIsBusy] = useState(false)
  const isBusyRef = useRef(false)
  const friends = cloudState?.friends ?? null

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
