import type { PlayerFriendGiftActionResult } from '../../../Types'
import { usePlayerCloudState } from '../PlayerCloud'
import { useMutation } from '@tanstack/react-query'
import {
  performPlayerFriendGiftAction,
  refreshPlayerFriendsState
} from '../PlayerCloud/playerCloudStore.helper'

export function usePlayerFriendProfile(friendId: string) {
  const { data: cloudState } = usePlayerCloudState()
  const friend = cloudState?.friends?.friends.find(
    ({ id }) => id === friendId
  )
  const profile = friend?.profile
    ? {
        ...friend.profile,
        availableGifts:
          cloudState?.profile?.availableGifts ?? friend.profile.availableGifts
      }
    : null
  const { mutateAsync: runGiftAction, isPending: isBusy } = useMutation<
    PlayerFriendGiftActionResult,
    Error,
    'send' | 'open'
  >({
    mutationKey: ['player-cloud', 'friend-gift', friendId],
    mutationFn: async (action) => {
      const result = await performPlayerFriendGiftAction(friendId, action)
      await refreshPlayerFriendsState().catch((error) => {
        console.error(
          'Could not refresh friend state after a gift action.',
          error
        )
      })
      return result
    }
  })

  return {
    profile,
    isBusy,
    sendGift: () => runGiftAction('send'),
    openGift: () => runGiftAction('open')
  }
}
