import { useMemo, useState } from 'react'

import { GameListItem } from '../../../../DesignSystem/GameListItem'
import type { PlayerFriend } from '../../../../Types'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { PlayerFriendGiftStatus } from '../PlayerFriendGiftStatus'
import { PlayerFriendsListControls } from '../PlayerFriendsListControls'
import { FaUser } from 'react-icons/fa6'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'
import { formatFriendCode } from '../../../../Helpers/Systems/Friends'

import './PlayerFriendsList.style.css'

type PlayerFriendsListProps = {
  friends: PlayerFriend[]
  onSelect: (friend: PlayerFriend) => void
}

export function PlayerFriendsList({
  friends,
  onSelect
}: PlayerFriendsListProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortDirection, setSortDirection] = useState<
    'ascending' | 'descending'
  >('ascending')
  const locale = getTextLocale()

  const visibleFriends = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase(locale)

    return [...friends]
      .filter((friend) => {
        if (!normalizedSearch) return true

        return [
          friend.name,
          friend.friendCode,
          formatFriendCode(friend.friendCode)
        ].some((value) =>
          value.toLocaleLowerCase(locale).includes(normalizedSearch)
        )
      })
      .sort((left, right) => {
        const comparison = left.name.localeCompare(right.name, locale, {
          numeric: true,
          sensitivity: 'base'
        })

        return sortDirection === 'ascending' ? comparison : -comparison
      })
  }, [friends, locale, searchTerm, sortDirection])

  if (friends.length === 0) {
    return (
      <DigimonCollectionEmptyState
        title={getTexts('GAME_FRIENDS_LIST_EMPTY_TITLE')}
        description={getTexts('GAME_FRIENDS_LIST_EMPTY_DESCRIPTION')}
      />
    )
  }

  return (
    <div className="player-friends-list-content">
      <PlayerFriendsListControls
        searchTerm={searchTerm}
        sortDirection={sortDirection}
        onSearchChange={setSearchTerm}
        onSortDirectionChange={() =>
          setSortDirection((direction) =>
            direction === 'ascending' ? 'descending' : 'ascending'
          )
        }
      />
      {visibleFriends.length > 0 ? (
        <GameScreenScrollArea
          className="player-friends-list"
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
              <span className="game-list-item-leading player-friends-list-avatar">
                <FaUser aria-hidden="true" />
              </span>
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
    </div>
  )
}
