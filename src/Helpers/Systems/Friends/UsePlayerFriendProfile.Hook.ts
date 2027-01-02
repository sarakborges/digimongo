import { useMutation } from '@tanstack/react-query'

import type { PlayerFriendGiftActionResult } from '@/Types/Index'

import {
  performPlayerFriendGiftAction,
  usePlayerCloudState
} from '@/Helpers/Systems/PlayerCloud/Index'

export function usePlayerFriendProfile(friendId: string) {
  const { data: playerState } = usePlayerCloudState((state) => ({
    friends: state.friends,
    availableGifts: state.profile?.availableGifts
  }))
  const friend = playerState?.friends?.friends.find(({ id }) => id === friendId)
  const profile = friend?.profile
    ? {
        ...friend.profile,
        availableGifts:
          playerState?.availableGifts ?? friend.profile.availableGifts
      }
    : null
  const { mutateAsync: runGiftAction, isPending: isBusy } = useMutation<
    PlayerFriendGiftActionResult,
    Error,
    'send' | 'open'
  >({
    mutationKey: ['player-cloud', 'friend-gift', friendId],
    mutationFn: (action) => performPlayerFriendGiftAction(friendId, action)
  })

  return {
    profile,
    isBusy,
    sendGift: () => runGiftAction('send'),
    openGift: () => runGiftAction('open')
  }
}
