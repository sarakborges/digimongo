import { useEffect } from 'react'

import { usePlayerProfileScreenStore } from '@/stores/playerProfileScreen.store'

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

  useEffect(() => () => reset(), [reset])

  return {
    selectedFriendId,
    setSelectedFriendId: selectFriend,
    friendSortControlVisible,
  }
}
