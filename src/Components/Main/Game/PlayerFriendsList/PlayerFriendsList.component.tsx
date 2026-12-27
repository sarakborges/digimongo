import { useMemo, useState } from 'react'

import { getTextLocale, getTexts } from '@/Helpers/Language'
import {
  getGroupedVisibleFriends,
  getVisibleFriends
} from '@/Helpers/Systems/Friends'

import { DigimonCollectionEmptyState } from '@/Components/Main/Game/DigimonCollectionEmptyState'
import { GameListGroup } from '@/Components/Main/Game/GameListGroup'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import { PlayerFriendGiftStatus } from '@/Components/Main/Game/PlayerFriendGiftStatus'
import { PlayerFriendListItem } from '@/Components/Main/Game/PlayerFriendListItem'
import type { PlayerFriendsListProps } from '@/Components/Main/Game/PlayerFriendsList/PlayerFriendsList.type'
import { PlayerFriendsListControls } from '@/Components/Main/Game/PlayerFriendsListControls'

export function PlayerFriendsList({
  friends,
  sortDirection,
  sortMethod,
  onSelect
}: PlayerFriendsListProps) {
  const [searchTerm, setSearchTerm] = useState('')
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
      <DigimonCollectionEmptyState
        title={getTexts('GAME_FRIENDS_LIST_EMPTY_TITLE')}
        description={getTexts('GAME_FRIENDS_LIST_EMPTY_DESCRIPTION')}
      />
    )
  }

  return (
    <>
      <PlayerFriendsListControls
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      {visibleFriends.length > 0 ? (
        <GameScreenScrollArea role="list">
          {groupedFriends.map(({ label, items }) => (
            <GameListGroup key={label} label={label}>
              {items.map((friend) => (
                <PlayerFriendListItem
                  key={friend.id}
                  name={friend.name}
                  friendCode={friend.friendCode}
                  ariaLabel={getTexts('GAME_FRIENDS_OPEN_PROFILE_LABEL', {
                    '{{NAME}}': friend.name
                  })}
                  onClick={() => onSelect(friend)}
                  status={
                    <PlayerFriendGiftStatus
                      receivedAt={friend.pendingGiftReceivedAt}
                      sentAt={friend.pendingGiftSentAt}
                    />
                  }
                />
              ))}
            </GameListGroup>
          ))}
        </GameScreenScrollArea>
      ) : (
        <DigimonCollectionEmptyState
          title={getTexts('GAME_FRIENDS_LIST_NO_RESULTS_TITLE')}
          description={getTexts('GAME_FRIENDS_LIST_NO_RESULTS_DESCRIPTION')}
        />
      )}
    </>
  )
}
