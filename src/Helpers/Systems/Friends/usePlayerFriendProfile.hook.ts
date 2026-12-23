import { useCallback, useEffect, useState } from 'react'

import type {
  PlayerFriendGiftActionResult,
  PlayerFriendProfile
} from '../../../Types'
import {
  getPlayerCloudState,
  performPlayerFriendGiftAction,
  refreshPlayerFriendsState,
  subscribePlayerCloudState
} from '../PlayerCloud/playerCloudStore.helper'

function getFriendProfile(friendId: string): PlayerFriendProfile | null {
  const state = getPlayerCloudState()
  const friend = state?.friends?.friends.find(({ id }) => id === friendId)

  if (!friend?.profile) return null

  return {
    ...friend.profile,
    availableGifts:
      state?.profile?.availableGifts ?? friend.profile.availableGifts
  }
}

export function usePlayerFriendProfile(friendId: string) {
  const [profile, setProfile] = useState<PlayerFriendProfile | null>(() =>
    getFriendProfile(friendId)
  )
  const [isBusy, setIsBusy] = useState(false)

  useEffect(() => {
    const syncProfile = () => setProfile(getFriendProfile(friendId))
    syncProfile()
    return subscribePlayerCloudState(syncProfile)
  }, [friendId])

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
