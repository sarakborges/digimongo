import { useMemo, useState } from 'react'

import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { PlayerFriendGiftStatus } from '../PlayerFriendGiftStatus'
import { PlayerFriendListItem } from '../PlayerFriendListItem'
import { PlayerFriendsListControls } from '../PlayerFriendsListControls'
import type { PlayerFriendsListProps } from './PlayerFriendsList.type'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'
import { getVisibleFriends } from '../../../../Helpers/Systems/Friends'

export function PlayerFriendsList({
  friends,
  sortDirection,
  onSelect
}: PlayerFriendsListProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const locale = getTextLocale()
  const visibleFriends = useMemo(
    () => getVisibleFriends({ friends, searchTerm, locale, sortDirection }),
    [friends, locale, searchTerm, sortDirection]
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
        <GameScreenScrollArea
          bottomPadding="compact"
          gutter="compact"
          role="list"
        >
          {visibleFriends.map((friend) => (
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
