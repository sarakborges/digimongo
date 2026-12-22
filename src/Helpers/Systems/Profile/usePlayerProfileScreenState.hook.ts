import { useState } from 'react'

import type { PlayerFriend } from '../../../Types'

export function usePlayerProfileScreenState() {
  const [selectedFriend, setSelectedFriend] = useState<PlayerFriend | null>(
    null
  )
  const [friendSortDirection, setFriendSortDirection] = useState<
    'ascending' | 'descending'
  >('ascending')
  const [friendSortControlVisible, setFriendSortControlVisible] =
    useState(false)

  const handleSelectFriend = (friend: PlayerFriend | null) => {
    setSelectedFriend(friend)
    if (friend) setFriendSortControlVisible(false)
  }
  const handleFriendSort = () => {
    setFriendSortDirection((direction) =>
      direction === 'ascending' ? 'descending' : 'ascending'
    )
  }

  return {
    selectedFriend,
    setSelectedFriend,
    friendSortDirection,
    friendSortControlVisible,
    setFriendSortControlVisible,
    handleSelectFriend,
    handleFriendSort
  }
}
