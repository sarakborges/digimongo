import { useCallback, useEffect } from 'react'

import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'
import { usePlayerProfileScreenStore } from '@/Stores/PlayerProfileScreen.Store'

export function usePlayerProfileScreenState() {
  const selectedFriendId = usePlayerProfileScreenStore(
    (state) => state.selectedFriendId
  )
  const friendSortControlVisible = usePlayerProfileScreenStore(
    (state) => state.friendSortControlVisible
  )
  const selectFriend = usePlayerProfileScreenStore(
    (state) => state.selectFriend
  )
  const reset = usePlayerProfileScreenStore((state) => state.reset)
  const handleReturnToMap = useGameNavigationStore(
    (state) => state.handleReturnToMap
  )
  const handleClose = useCallback(() => {
    if (selectedFriendId) {
      selectFriend(null)
      return
    }

    handleReturnToMap()
  }, [handleReturnToMap, selectFriend, selectedFriendId])

  useEffect(() => () => reset(), [reset])

  return {
    selectedFriendId,
    friendSortControlVisible,
    handleClose
  }
}
