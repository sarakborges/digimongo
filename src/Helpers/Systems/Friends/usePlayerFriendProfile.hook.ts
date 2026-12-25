import { useCallback, useState } from 'react'

import type { PlayerFriendGiftActionResult } from '../../../Types'
import {
  refreshPlayerFriendsState,
  usePlayerCloudState
} from '../PlayerCloud'
import { performPlayerFriendGiftAction } from '../PlayerCloud/playerCloudStore.helper'

export function usePlayerFriendProfile(friendId: string) {
  const { data: cloudState } = usePlayerCloudState()
  const [isBusy, setIsBusy] = useState(false)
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

  const runGiftAction = useCallback(
    async (action: 'send' | 'open'): Promise<PlayerFriendGiftActionResult> => {
      setIsBusy(true)
      try {
        const result = await performPlayerFriendGiftAction(friendId, action)
        await refreshPlayerFriendsState().catch((error) => {
          console.error(
            'Could not refresh friend state after a gift action.',
            error
          )
        })
        return result
      } finally {
        setIsBusy(false)
      }
    },
    [friendId]
  )

  return {
    profile,
    isBusy,
    sendGift: () => runGiftAction('send'),
    openGift: () => runGiftAction('open')
  }
}
