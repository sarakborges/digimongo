import type { GameNotification } from '../../../Types'
import { acceptPlayerFriendRequest } from './acceptPlayerFriendRequest.helper'
import { addPlayerFriend } from './addPlayerFriend.helper'
import { cancelPlayerFriendRequest } from './cancelPlayerFriendRequest.helper'
import { rejectPlayerFriendRequest } from './rejectPlayerFriendRequest.helper'
import { removePlayerFriend } from './removePlayerFriend.helper'
import { usePlayerFriends } from './usePlayerFriends.hook'

type UsePlayerFriendActionsProps = {
  notifyGameEvent: (notification: GameNotification) => void
}

export function usePlayerFriendActions({
  notifyGameEvent
}: UsePlayerFriendActionsProps) {
  const friends = usePlayerFriends()

  return {
    friends,
    addFriend: (friendCode: string) =>
      addPlayerFriend(friends, notifyGameEvent, friendCode),
    acceptRequest: (requestId: string) =>
      acceptPlayerFriendRequest(friends, notifyGameEvent, requestId),
    rejectRequest: (requestId: string) =>
      rejectPlayerFriendRequest(friends, notifyGameEvent, requestId),
    cancelRequest: (requestId: string) =>
      cancelPlayerFriendRequest(friends, notifyGameEvent, requestId),
    removeFriend: (friendshipId: string) =>
      removePlayerFriend(friends, notifyGameEvent, friendshipId)
  }
}
