import { useEffect } from 'react'

import { usePlayerProfileScreenStore } from '@/stores/playerProfileScreen.store'

export function usePlayerProfileScreenState() {
  const selectedFriend = usePlayerProfileScreenStore(
    (state) => state.selectedFriend
  )
  const friendSortMethod = usePlayerProfileScreenStore(
    (state) => state.friendSortMethod
  )
  const friendSortDirection = usePlayerProfileScreenStore(
    (state) => state.friendSortDirection
  )
  const friendSortControlVisible = usePlayerProfileScreenStore(
    (state) => state.friendSortControlVisible
  )
  const selectFriend = usePlayerProfileScreenStore(
    (state) => state.selectFriend
  )
  const sortFriendsBy = usePlayerProfileScreenStore(
    (state) => state.sortFriendsBy
  )
  const setFriendSortControlVisible = usePlayerProfileScreenStore(
    (state) => state.setFriendSortControlVisible
  )
  const reset = usePlayerProfileScreenStore((state) => state.reset)

  useEffect(() => () => reset(), [reset])

  return {
    selectedFriend,
    setSelectedFriend: selectFriend,
    friendSortMethod,
    friendSortDirection,
    friendSortControlVisible,
    setFriendSortControlVisible,
    handleSelectFriend: selectFriend,
    handleFriendSort: sortFriendsBy
  }
}
