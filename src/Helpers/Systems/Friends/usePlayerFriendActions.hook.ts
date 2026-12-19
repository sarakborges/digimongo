import { getTexts } from '../../Language'
import { usePlayerFriends } from './usePlayerFriends.hook'

type UsePlayerFriendActionsProps = {
  onToast: (message: string) => void
}

export function usePlayerFriendActions({
  onToast
}: UsePlayerFriendActionsProps) {
  const friends = usePlayerFriends()

  function showActionError(error: unknown) {
    const message =
      error instanceof Error && error.message.trim()
        ? error.message
        : getTexts('GAME_REQUEST_FAILED_TOAST')
    onToast(message)
  }

  async function addFriend(friendCode: string): Promise<boolean> {
    try {
      if (await friends.sendFriendRequest(friendCode)) {
        onToast(getTexts('GAME_FRIENDS_REQUEST_SENT_TOAST'))
        return true
      }
      onToast(getTexts('GAME_REQUEST_FAILED_TOAST'))
    } catch (error) {
      showActionError(error)
    }

    return false
  }

  async function acceptRequest(requestId: string) {
    try {
      if (await friends.acceptFriendRequest(requestId)) {
        onToast(getTexts('GAME_FRIENDS_REQUEST_ACCEPTED_TOAST'))
        return
      }
      onToast(getTexts('GAME_REQUEST_FAILED_TOAST'))
    } catch (error) {
      showActionError(error)
    }
  }

  async function rejectRequest(requestId: string) {
    try {
      if (await friends.rejectFriendRequest(requestId)) {
        onToast(getTexts('GAME_FRIENDS_REQUEST_REJECTED_TOAST'))
        return
      }
      onToast(getTexts('GAME_REQUEST_FAILED_TOAST'))
    } catch (error) {
      showActionError(error)
    }
  }

  async function cancelRequest(requestId: string) {
    try {
      if (await friends.cancelFriendRequest(requestId)) {
        onToast(getTexts('GAME_FRIENDS_REQUEST_REMOVED_TOAST'))
        return
      }
      onToast(getTexts('GAME_REQUEST_FAILED_TOAST'))
    } catch (error) {
      showActionError(error)
    }
  }

  async function removeFriend(friendshipId: string) {
    try {
      if (await friends.removeFriend(friendshipId)) {
        onToast(getTexts('GAME_FRIENDS_FRIEND_REMOVED_TOAST'))
        return
      }
      onToast(getTexts('GAME_REQUEST_FAILED_TOAST'))
    } catch (error) {
      showActionError(error)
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
