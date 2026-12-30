import type { GameNotification } from '../../../Types'
import type {
  PlayerFriendActionNotifier,
  PlayerFriendOperation,
  PlayerFriendsActionMethods
} from './PlayerFriendsAction.type'
import { performPlayerFriendAction } from './performPlayerFriendAction.helper'

export function executePlayerFriendAction(
  friends: PlayerFriendsActionMethods,
  notifyGameEvent: PlayerFriendActionNotifier,
  operation: PlayerFriendOperation
): Promise<boolean> {
  switch (operation.type) {
    case 'add':
      return performPlayerFriendAction(
        () => friends.sendFriendRequest(operation.friendCode),
        { type: 'friend-request-sent' },
        notifyGameEvent
      )
    case 'accept':
      return performPlayerFriendAction(
        () => friends.acceptFriendRequest(operation.requestId),
        { type: 'friend-request-accepted' },
        notifyGameEvent
      )
    case 'reject':
      return performPlayerFriendAction(
        () => friends.rejectFriendRequest(operation.requestId),
        { type: 'friend-request-rejected' },
        notifyGameEvent
      )
    case 'cancel':
      return performPlayerFriendAction(
        () => friends.cancelFriendRequest(operation.requestId),
        { type: 'friend-request-cancelled' },
        notifyGameEvent
      )
    case 'remove':
      return performPlayerFriendAction(
        () => friends.removeFriend(operation.friendshipId),
        { type: 'friend-removed' },
        notifyGameEvent
      )
  }
}
