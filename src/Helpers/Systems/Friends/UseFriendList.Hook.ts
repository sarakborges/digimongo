import { useMemo, useState } from 'react'

import { usePlayerProfileScreenStore } from '@/stores/playerProfileScreen.store'

import { getTextLocale } from '@/Helpers/Language'
import { getSortGroupInitialLabel, groupSortedItems } from '@/Helpers/Systems/Sorting'
import { getVisibleFriends } from '@/Helpers/Systems/Friends/GetVisibleFriends.Helper'
import { usePlayerFriends } from '@/Helpers/Systems/Friends/UsePlayerFriends.Hook'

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
          ? friend.friendCode.match(/\d/)?.[0] ?? '#'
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
