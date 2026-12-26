import type {
  PlayerFriendActionNotifier,
  PlayerFriendsActionMethods
} from './PlayerFriendsAction.type'
import { performPlayerFriendAction } from './performPlayerFriendAction.helper'

export function removePlayerFriend(
  friends: PlayerFriendsActionMethods,
  notifyGameEvent: PlayerFriendActionNotifier,
  friendshipId: string
): Promise<boolean> {
  return performPlayerFriendAction(
    () => friends.removeFriend(friendshipId),
    { type: 'friend-removed' },
    notifyGameEvent
  )
}
