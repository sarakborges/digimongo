import { useMemo, useState } from 'react'

import { GameListItem } from '../../../../DesignSystem/GameListItem'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { PlayerAvatarIcon } from '../PlayerAvatarIcon'
import { PlayerFriendGiftStatus } from '../PlayerFriendGiftStatus'
import { PlayerFriendsListControls } from '../PlayerFriendsListControls'
import type { PlayerFriendsListProps } from './PlayerFriendsList.type'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'
import {
  formatFriendCode,
  getVisibleFriends
} from '../../../../Helpers/Systems/Friends'

import './PlayerFriendsList.style.css'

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
          variant="friends-list"
          gutter="compact"
          role="list"
        >
          {visibleFriends.map((friend) => (
            <GameListItem
              key={friend.id}
              className="player-friends-list-item"
              ariaLabel={getTexts('GAME_FRIENDS_OPEN_PROFILE_LABEL', {
                '{{NAME}}': friend.name
              })}
              onClick={() => onSelect(friend)}
            >
              <PlayerAvatarIcon />
              <span className="game-list-item-copy">
                <strong className="game-list-item-title">{friend.name}</strong>
                <span className="game-list-item-description">
                  {formatFriendCode(friend.friendCode)}
                </span>
                <PlayerFriendGiftStatus
                  receivedAt={friend.pendingGiftReceivedAt}
                  sentAt={friend.pendingGiftSentAt}
                />
              </span>
            </GameListItem>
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
