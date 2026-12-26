import type {
  PlayerFriendActionNotifier,
  PlayerFriendsActionMethods
} from './PlayerFriendsAction.type'
import { performPlayerFriendAction } from './performPlayerFriendAction.helper'

export async function cancelPlayerFriendRequest(
  friends: PlayerFriendsActionMethods,
  notifyGameEvent: PlayerFriendActionNotifier,
  requestId: string
): Promise<void> {
  await performPlayerFriendAction(
    () => friends.cancelFriendRequest(requestId),
    { type: 'friend-request-cancelled' },
    notifyGameEvent
  )
}
