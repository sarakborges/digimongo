import { executePlayerFriendAction } from './executePlayerFriendAction.helper'
import type { PlayerFriendOperation } from './PlayerFriendsAction.type'
import { usePlayerFriendsStore } from './playerFriends.store'
import { usePlayerFriends } from './usePlayerFriends.hook'

export function usePlayerFriendActions() {
  const friends = usePlayerFriends()
  const notifyGameEvent = usePlayerFriendsStore(
    (state) => state.notifyGameEvent
  )
  const runAction = (operation: PlayerFriendOperation) =>
    executePlayerFriendAction(friends, notifyGameEvent, operation)

  return {
    friends,
    notifyGameEvent,
    addFriend: (friendCode: string) =>
      runAction({ type: 'add', friendCode }),
    acceptRequest: async (requestId: string) => {
      await runAction({ type: 'accept', requestId })
    },
    rejectRequest: async (requestId: string) => {
      await runAction({ type: 'reject', requestId })
    },
    cancelRequest: async (requestId: string) => {
      await runAction({ type: 'cancel', requestId })
    },
    removeFriend: (friendshipId: string) =>
      runAction({ type: 'remove', friendshipId })
  }
}
