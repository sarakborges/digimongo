import { useState } from 'react'

import type {
  PlayerFriend,
  PlayerFriendSortMethod
} from '../../../Types'

export function usePlayerProfileScreenState() {
  const [selectedFriend, setSelectedFriend] = useState<PlayerFriend | null>(
    null
  )
  const [friendSortMethod, setFriendSortMethod] =
    useState<PlayerFriendSortMethod>('name')
  const [friendSortDirection, setFriendSortDirection] = useState<
    'ascending' | 'descending'
  >('ascending')
  const [friendSortControlVisible, setFriendSortControlVisible] =
    useState(false)

  const handleSelectFriend = (friend: PlayerFriend | null) => {
    setSelectedFriend(friend)
    if (friend) setFriendSortControlVisible(false)
  }
  const handleFriendSort = (method: PlayerFriendSortMethod) => {
    setFriendSortDirection((direction) => {
      if (friendSortMethod !== method) return 'ascending'

      return direction === 'ascending' ? 'descending' : 'ascending'
    })
    setFriendSortMethod(method)
  }

  return {
    selectedFriend,
    setSelectedFriend,
    friendSortMethod,
    friendSortDirection,
    friendSortControlVisible,
    setFriendSortControlVisible,
    handleSelectFriend,
    handleFriendSort
  }
}
