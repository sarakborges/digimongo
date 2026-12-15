import { useCallback, useEffect, useRef, useState } from 'react'

import {
  getPlayerCloudState,
  performPlayerFriendsAction,
  refreshPlayerFriendsState,
  subscribePlayerCloudState
} from '../PlayerCloud/playerCloudStore.helper'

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
      path: string,
      body: Record<string, string | number | boolean> = {}
    ): Promise<boolean> => {
      if (isBusyRef.current) return false

      isBusyRef.current = true
      setIsBusy(true)

      try {
        await performPlayerFriendsAction('/api/players/friends' + path, body)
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
