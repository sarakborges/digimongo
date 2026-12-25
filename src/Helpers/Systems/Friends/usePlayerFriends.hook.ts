import { useCallback, useRef } from 'react'

import { performPlayerFriendsAction, usePlayerCloudState } from '../PlayerCloud'
import type { PlayerFriendsRealtimeAction } from '../WorldRealtime/playerFriendsRealtime.helper'
import { useMutation } from '@tanstack/react-query'

type PlayerFriendsMutationVariables = {
  action: Exclude<PlayerFriendsRealtimeAction, 'list'>
  body: Record<string, string>
}

export function usePlayerFriends() {
  const { data: friends } = usePlayerCloudState((state) => state.friends)
  const isBusyRef = useRef(false)
  const playerFriends = friends ?? null
  const { mutateAsync: runPlayerFriendsAction, isPending: isBusy } =
    useMutation({
      mutationKey: ['player-cloud', 'friends'],
      mutationFn: ({ action, body }: PlayerFriendsMutationVariables) =>
        performPlayerFriendsAction(action, body)
    })

  const runAction = useCallback(
    async (
      action: Exclude<PlayerFriendsRealtimeAction, 'list'>,
      body: Record<string, string> = {}
    ): Promise<boolean> => {
      if (isBusyRef.current) return false

      isBusyRef.current = true

      try {
        await runPlayerFriendsAction({ action, body })
        return true
      } finally {
        isBusyRef.current = false
      }
    },
    [runPlayerFriendsAction]
  )

  return {
    friends: playerFriends,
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
