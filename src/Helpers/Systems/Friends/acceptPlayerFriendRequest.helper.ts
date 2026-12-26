import type {
  PlayerFriendActionNotifier,
  PlayerFriendsActionMethods
} from './PlayerFriendsAction.type'
import { performPlayerFriendAction } from './performPlayerFriendAction.helper'

export async function acceptPlayerFriendRequest(
  friends: PlayerFriendsActionMethods,
  notifyGameEvent: PlayerFriendActionNotifier,
  requestId: string
): Promise<void> {
  await performPlayerFriendAction(
    () => friends.acceptFriendRequest(requestId),
    { type: 'friend-request-accepted' },
    notifyGameEvent
  )
}
