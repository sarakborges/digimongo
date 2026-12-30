import type { GameNotification } from '../../../Types'
import { executePlayerFriendAction } from './executePlayerFriendAction.helper'
import type { PlayerFriendOperation } from './PlayerFriendsAction.type'
import { usePlayerFriends } from './usePlayerFriends.hook'

type UsePlayerFriendActionsProps = {
  notifyGameEvent: (notification: GameNotification) => void
}

export function usePlayerFriendActions({
  notifyGameEvent
}: UsePlayerFriendActionsProps) {
  const friends = usePlayerFriends()
  const runAction = (operation: PlayerFriendOperation) =>
    executePlayerFriendAction(friends, notifyGameEvent, operation)

  return {
    friends,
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
