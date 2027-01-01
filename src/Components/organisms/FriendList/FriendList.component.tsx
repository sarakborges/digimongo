import { useMemo, useState } from 'react'

import { getTextLocale, getTexts } from '@/Helpers/Language'
import {
  formatFriendCode,
  getVisibleFriends,
  usePlayerFriends
} from '@/Helpers/Systems/Friends/Index'
import {
  getSortGroupInitialLabel,
  groupSortedItems
} from '@/Helpers/Systems/Sorting'
import { usePlayerProfileScreenStore } from '@/stores/playerProfileScreen.store'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch'

import { PlayerAvatarIcon } from '@/Components/atoms/PlayerAvatarIcon'
import { EmptyState } from '@/Components/molecules/EmptyState'
import { FriendGiftStatus } from '@/Components/molecules/FriendGiftStatus'
import { ScrollArea } from '@/Components/atoms/ScrollArea'
import { DataView } from '@/Components/organisms/DataView/Index'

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
    () =>
      groupSortedItems(visibleFriends, (friend) =>
        sortMethod === 'friendCode'
          ? friend.friendCode.match(/\d/)?.[0] ?? '#'
          : getSortGroupInitialLabel(friend.name, locale)
      ),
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
        <ScrollArea>
          <DataView
            groups={groupedFriends}
            displayFormat="list"
            getPresentation={(friend) => ({
              visual: <PlayerAvatarIcon />,
              title: friend.name,
              description: (
                <>
                  <span>{formatFriendCode(friend.friendCode)}</span>
                  <FriendGiftStatus
                    receivedAt={friend.pendingGiftReceivedAt}
                    sentAt={friend.pendingGiftSentAt}
                  />
                </>
              ),
              trailing: null
            })}
            onSelect={(friend) => selectFriend(friend.id)}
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
