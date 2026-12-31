import { executePlayerFriendAction } from './executePlayerFriendAction.helper'
import type { PlayerFriendOperation } from './PlayerFriendsAction.type'
import { usePlayerFriendsStore } from '@/stores/playerFriends.store'

export function usePlayerFriendActions() {
  const store = usePlayerFriendsStore()
  const runAction = (operation: PlayerFriendOperation) =>
    executePlayerFriendAction(store, store.notifyGameEvent, operation)

  return {
    isBusy: store.isBusy,
    notifyGameEvent: store.notifyGameEvent,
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
