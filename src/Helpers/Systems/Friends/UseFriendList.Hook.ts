import { useMemo, useState } from 'react'

import { getVisibleFriends } from './GetVisibleFriends.Helper'
import { usePlayerFriends } from './UsePlayerFriends.Hook'
import { usePlayerProfileScreenStore } from '@/Stores/PlayerProfileScreen.Store'

import { getTextLocale } from '@/Helpers/Language/Index'
import {
  getSortGroupInitialLabel,
  groupSortedItems
} from '@/Helpers/Systems/Sorting/Index'

export function useFriendList() {
  const [searchTerm, setSearchTerm] = useState('')
  const friendsState = usePlayerFriends()
  const friends = friendsState?.friends ?? []
  const sortDirection = usePlayerProfileScreenStore(
    (state) => state.friendSortDirection
  )
  const sortMethod = usePlayerProfileScreenStore(
    (state) => state.friendSortMethod
  )
  const selectFriend = usePlayerProfileScreenStore(
    (state) => state.selectFriend
  )
  const locale = getTextLocale()
  const visibleFriends = useMemo(
    () =>
      getVisibleFriends({
        friends,
        searchTerm,
        locale,
        sortDirection,
        sortMethod
      }),
    [friends, locale, searchTerm, sortDirection, sortMethod]
  )
  const groups = useMemo(
    () =>
      groupSortedItems(visibleFriends, (friend) =>
        sortMethod === 'friendCode'
          ? (friend.friendCode.match(/\d/)?.[0] ?? '#')
          : getSortGroupInitialLabel(friend.name, locale)
      ),
    [locale, sortMethod, visibleFriends]
  )

  return {
    hasFriends: friends.length > 0,
    searchTerm,
    setSearchTerm,
    visibleFriends,
    groups,
    selectFriend
  }
}
