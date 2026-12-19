import { getTexts } from '../../Language'
import { usePlayerFriends } from './usePlayerFriends.hook'

type UsePlayerFriendActionsProps = {
  onToast: (message: string) => void
}

export function usePlayerFriendActions({
  onToast
}: UsePlayerFriendActionsProps) {
  const friends = usePlayerFriends()

  async function addFriend(friendCode: string): Promise<boolean> {
    try {
      if (await friends.sendFriendRequest(friendCode)) {
        onToast(getTexts('GAME_FRIENDS_REQUEST_SENT_TOAST'))
        return true
      }
    } catch {
      // The shared request handler displays the failure toast.
    }

    return false
  }

  async function acceptRequest(requestId: string) {
    try {
      if (await friends.acceptFriendRequest(requestId)) {
        onToast(getTexts('GAME_FRIENDS_REQUEST_ACCEPTED_TOAST'))
      }
    } catch {
      // The shared request handler displays the failure toast.
    }
  }

  async function rejectRequest(requestId: string) {
    try {
      if (await friends.rejectFriendRequest(requestId)) {
        onToast(getTexts('GAME_FRIENDS_REQUEST_REJECTED_TOAST'))
      }
    } catch {
      // The shared request handler displays the failure toast.
    }
  }

  async function cancelRequest(requestId: string) {
    try {
      if (await friends.cancelFriendRequest(requestId)) {
        onToast(getTexts('GAME_FRIENDS_REQUEST_REMOVED_TOAST'))
      }
    } catch {
      // The shared request handler displays the failure toast.
    }
  }

  async function removeFriend(friendshipId: string) {
    try {
      if (await friends.removeFriend(friendshipId)) {
        onToast(getTexts('GAME_FRIENDS_FRIEND_REMOVED_TOAST'))
      }
    } catch {
      // The shared request handler displays the failure toast.
    }
  }

  return {
    friends,
    addFriend,
    acceptRequest,
    rejectRequest,
    cancelRequest,
    removeFriend
  }
}
