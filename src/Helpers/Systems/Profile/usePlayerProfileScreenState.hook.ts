import { useEffect } from 'react'

import { usePlayerProfileScreenStore } from '@/stores/playerProfileScreen.store'

export function usePlayerProfileScreenState() {
  const selectedFriend = usePlayerProfileScreenStore(
    (state) => state.selectedFriend
  )
  const friendSortControlVisible = usePlayerProfileScreenStore(
    (state) => state.friendSortControlVisible
  )
  const selectFriend = usePlayerProfileScreenStore(
    (state) => state.selectFriend
  )
  const setFriendSortControlVisible = usePlayerProfileScreenStore(
    (state) => state.setFriendSortControlVisible
  )
  const reset = usePlayerProfileScreenStore((state) => state.reset)

  useEffect(() => () => reset(), [reset])

  return {
    selectedFriend,
    setSelectedFriend: selectFriend,
    friendSortControlVisible,
    setFriendSortControlVisible
  }
}
