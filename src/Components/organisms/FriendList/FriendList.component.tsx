import { useMemo, useState } from 'react'

import { getTextLocale, getTexts } from '@/Helpers/Language'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch'
import {
  getGroupedVisibleFriends,
  getVisibleFriends,
  usePlayerFriends
} from '@/Helpers/Systems/Friends/Index'
import { usePlayerProfileScreenStore } from '@/stores/playerProfileScreen.store'

import { EmptyState } from '@/Components/molecules/EmptyState'
import { GroupedList } from '@/Components/molecules/GroupedList'
import { ScrollArea } from '@/Components/atoms/ScrollArea'
import { FriendGiftStatus } from '@/Components/molecules/FriendGiftStatus'
import { FriendListItem } from '@/Components/molecules/FriendListItem'

export function FriendList() {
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
  const groupedFriends = useMemo(
    () => getGroupedVisibleFriends(visibleFriends, sortMethod, locale),
    [locale, sortMethod, visibleFriends]
  )

  if (friends.length === 0) {
    return (
      <EmptyState
        title={getTexts('GAME_FRIENDS_LIST_EMPTY_TITLE')}
        description={getTexts('GAME_FRIENDS_LIST_EMPTY_DESCRIPTION')}
      />
    )
  }

  return (
    <>
      <HeaderSearch
        label={getTexts('GAME_FRIENDS_LIST_SEARCH_LABEL')}
        placeholder={getTexts('GAME_FRIENDS_LIST_SEARCH_PLACEHOLDER')}
        value={searchTerm}
        clearLabel={getTexts('GAME_FRIENDS_LIST_CLEAR_SEARCH_LABEL')}
        onChange={setSearchTerm}
      />
      {visibleFriends.length > 0 ? (
        <ScrollArea role="list">
          <GroupedList
            groups={groupedFriends}
            renderItems={(items) =>
              items.map((friend) => (
                <FriendListItem
                  key={friend.id}
                  name={friend.name}
                  friendCode={friend.friendCode}
                  onClick={() => selectFriend(friend.id)}
                  status={
                    <FriendGiftStatus
                      receivedAt={friend.pendingGiftReceivedAt}
                      sentAt={friend.pendingGiftSentAt}
                    />
                  }
                />
              ))
            }
          />
        </ScrollArea>
      ) : (
        <EmptyState
          title={getTexts('GAME_FRIENDS_LIST_NO_RESULTS_TITLE')}
          description={getTexts('GAME_FRIENDS_LIST_NO_RESULTS_DESCRIPTION')}
        />
      )}
    </>
  )
}
