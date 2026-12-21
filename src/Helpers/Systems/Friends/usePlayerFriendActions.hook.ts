import type { GameNotification } from '../../../Types'
import { usePlayerFriends } from './usePlayerFriends.hook'

type UsePlayerFriendActionsProps = {
  notifyGameEvent: (notification: GameNotification) => void
}

export function usePlayerFriendActions({
  notifyGameEvent
}: UsePlayerFriendActionsProps) {
  const friends = usePlayerFriends()

  function showActionError(error?: unknown) {
    notifyGameEvent({
      type: 'request-failed',
      message: error instanceof Error ? error.message : undefined
    })
  }

  async function addFriend(friendCode: string): Promise<boolean> {
    try {
      if (await friends.sendFriendRequest(friendCode)) {
        notifyGameEvent({ type: 'friend-request-sent' })
        return true
      }
      showActionError()
    } catch (error) {
      showActionError(error)
    }

    return false
  }

  async function acceptRequest(requestId: string) {
    try {
      if (await friends.acceptFriendRequest(requestId)) {
        notifyGameEvent({ type: 'friend-request-accepted' })
        return
      }
      showActionError()
    } catch (error) {
      showActionError(error)
    }
  }

  async function rejectRequest(requestId: string) {
    try {
      if (await friends.rejectFriendRequest(requestId)) {
        notifyGameEvent({ type: 'friend-request-rejected' })
        return
      }
      showActionError()
    } catch (error) {
      showActionError(error)
    }
  }

  async function cancelRequest(requestId: string) {
    try {
      if (await friends.cancelFriendRequest(requestId)) {
        notifyGameEvent({ type: 'friend-request-cancelled' })
        return
      }
      showActionError()
    } catch (error) {
      showActionError(error)
    }
  }

  async function removeFriend(friendshipId: string): Promise<boolean> {
    try {
      if (await friends.removeFriend(friendshipId)) {
        notifyGameEvent({ type: 'friend-removed' })
        return true
      }
      showActionError()
    } catch (error) {
      showActionError(error)
    }
    return false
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
