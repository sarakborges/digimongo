import { useCallback, useEffect, useRef, useState } from 'react'

import type { PlayerFriendsState } from '../../../Types'
import {
  getPlayerCloudState,
  performPlayerFriendsRequest,
  subscribePlayerCloudState
} from '../PlayerCloud/playerCloudStore.helper'

export function usePlayerFriends() {
  const [friends, setFriends] = useState<PlayerFriendsState | null>(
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
    async (path: string, body?: Record<string, string>): Promise<boolean> => {
      if (isBusyRef.current) return false

      isBusyRef.current = true
      setIsBusy(true)

      try {
        await performPlayerFriendsRequest(path, body ?? {})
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
      runAction('/requests', { friendCode }),
    acceptFriendRequest: (requestId: string) =>
      runAction('/requests/' + requestId + '/accept'),
    rejectFriendRequest: (requestId: string) =>
      runAction('/requests/' + requestId + '/reject'),
    cancelFriendRequest: (requestId: string) =>
      runAction('/requests/' + requestId + '/cancel')
  }
}
