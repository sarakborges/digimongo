import type {
  PlayerFriendActionNotifier,
  PlayerFriendsActionMethods
} from './PlayerFriendsAction.type'
import { performPlayerFriendAction } from './performPlayerFriendAction.helper'

export function addPlayerFriend(
  friends: PlayerFriendsActionMethods,
  notifyGameEvent: PlayerFriendActionNotifier,
  friendCode: string
): Promise<boolean> {
  return performPlayerFriendAction(
    () => friends.sendFriendRequest(friendCode),
    { type: 'friend-request-sent' },
    notifyGameEvent
  )
}
