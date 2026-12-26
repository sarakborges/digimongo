import type {
  PlayerFriendActionNotifier,
  PlayerFriendsActionMethods
} from './PlayerFriendsAction.type'
import { performPlayerFriendAction } from './performPlayerFriendAction.helper'

export async function rejectPlayerFriendRequest(
  friends: PlayerFriendsActionMethods,
  notifyGameEvent: PlayerFriendActionNotifier,
  requestId: string
): Promise<void> {
  await performPlayerFriendAction(
    () => friends.rejectFriendRequest(requestId),
    { type: 'friend-request-rejected' },
    notifyGameEvent
  )
}
