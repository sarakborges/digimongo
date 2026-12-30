import { usePlayerCloudState } from '../PlayerCloud'
import { usePlayerFriendsStore } from './playerFriends.store'

export function usePlayerFriends() {
  const { data: friends } = usePlayerCloudState((state) => state.friends)
  const isBusy = usePlayerFriendsStore((state) => state.isBusy)
  const sendFriendRequest = usePlayerFriendsStore(
    (state) => state.sendFriendRequest
  )
  const acceptFriendRequest = usePlayerFriendsStore(
    (state) => state.acceptFriendRequest
  )
  const rejectFriendRequest = usePlayerFriendsStore(
    (state) => state.rejectFriendRequest
  )
  const cancelFriendRequest = usePlayerFriendsStore(
    (state) => state.cancelFriendRequest
  )
  const removeFriend = usePlayerFriendsStore((state) => state.removeFriend)

  return {
    friends: friends ?? null,
    isBusy,
    sendFriendRequest,
    acceptFriendRequest,
    rejectFriendRequest,
    cancelFriendRequest,
    removeFriend
  }
}
