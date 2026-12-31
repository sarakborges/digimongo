import { useGameNotificationsStore } from '@/stores/gameNotifications.store'
import { usePlayerFriendsStore } from '@/stores/playerFriends.store'

import { executePlayerFriendAction } from './ExecutePlayerFriendAction.Helper'
import type { PlayerFriendOperation } from './PlayerFriendsAction.type'

export function usePlayerFriendActions() {
  const store = usePlayerFriendsStore()
  const notifyGameEvent = useGameNotificationsStore(
    (state) => state.notifyGameEvent
  )
  const runAction = (operation: PlayerFriendOperation) =>
    executePlayerFriendAction(store, notifyGameEvent, operation)

  return {
    isBusy: store.isBusy,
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
