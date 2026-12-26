import { useMutation } from '@tanstack/react-query'
import { useRef } from 'react'

import { performPlayerFriendsAction, usePlayerCloudState } from '../PlayerCloud'
import type { PlayerFriendsMutationVariables } from './PlayerFriendsAction.type'
import { runPlayerFriendsAction } from './runPlayerFriendsAction.helper'

export function usePlayerFriends() {
  const { data: friends } = usePlayerCloudState((state) => state.friends)
  const isBusyRef = useRef(false)
  const playerFriends = friends ?? null
  const { mutateAsync: runPlayerFriendsActionMutation, isPending: isBusy } =
    useMutation({
      mutationKey: ['player-cloud', 'friends'],
      mutationFn: ({ action, body }: PlayerFriendsMutationVariables) =>
        performPlayerFriendsAction(action, body)
    })

  return {
    friends: playerFriends,
    isBusy,
    sendFriendRequest: (friendCode: string) =>
      runPlayerFriendsAction(
        isBusyRef,
        runPlayerFriendsActionMutation,
        { action: 'send', body: { friendCode } }
      ),
    acceptFriendRequest: (requestId: string) =>
      runPlayerFriendsAction(
        isBusyRef,
        runPlayerFriendsActionMutation,
        { action: 'accept', body: { requestId } }
      ),
    rejectFriendRequest: (requestId: string) =>
      runPlayerFriendsAction(
        isBusyRef,
        runPlayerFriendsActionMutation,
        { action: 'reject', body: { requestId } }
      ),
    cancelFriendRequest: (requestId: string) =>
      runPlayerFriendsAction(
        isBusyRef,
        runPlayerFriendsActionMutation,
        { action: 'cancel', body: { requestId } }
      ),
    removeFriend: (friendshipId: string) =>
      runPlayerFriendsAction(
        isBusyRef,
        runPlayerFriendsActionMutation,
        { action: 'remove', body: { friendshipId } }
      )
  }
}
