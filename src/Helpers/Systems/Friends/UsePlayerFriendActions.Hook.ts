import { executePlayerFriendAction } from './ExecutePlayerFriendAction.Helper'
import type { PlayerFriendOperation } from './PlayerFriendsAction.Type'
import { useGameNotificationsStore } from '@/Stores/GameNotifications.Store'
import { usePlayerFriendsStore } from '@/Stores/PlayerFriends.Store'

export function usePlayerFriendActions() {
  const store = usePlayerFriendsStore()
  const notifyGameEvent = useGameNotificationsStore(
    (state) => state.notifyGameEvent
  )
  const runAction = (operation: PlayerFriendOperation) =>
    executePlayerFriendAction(store, notifyGameEvent, operation)

  return {
    isBusy: store.isBusy,
    addFriend: (friendCode: string) => runAction({ type: 'add', friendCode }),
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
