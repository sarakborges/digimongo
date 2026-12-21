import { GameListItem } from '../../../../DesignSystem/GameListItem'
import type { PlayerFriend } from '../../../../Types'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { PlayerFriendGiftStatus } from '../PlayerFriendGiftStatus'
import { FaUser } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'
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
  if (friends.length === 0) {
    return (
      <DigimonCollectionEmptyState
        title={getTexts('GAME_FRIENDS_LIST_EMPTY_TITLE')}
        description={getTexts('GAME_FRIENDS_LIST_EMPTY_DESCRIPTION')}
      />
    )
  }

  return (
    <GameScreenScrollArea
      className="player-friends-list"
      gutter="compact"
      role="list"
    >
      {friends.map((friend) => (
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
  )
}
