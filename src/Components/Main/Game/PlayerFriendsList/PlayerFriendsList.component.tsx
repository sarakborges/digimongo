import { GameListItem } from '../../../../DesignSystem/GameListItem'
import type { PlayerFriend } from '../../../../Types'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { FaUser } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'
import { formatFriendCode } from '../../../../Helpers/Systems/Friends'

import './PlayerFriendsList.style.css'

type PlayerFriendsListProps = {
  friends: PlayerFriend[]
}

export function PlayerFriendsList({ friends }: PlayerFriendsListProps) {
  if (friends.length === 0) {
    return (
      <DigimonCollectionEmptyState
        title={getTexts('GAME_FRIENDS_LIST_EMPTY_TITLE')}
        description={getTexts('GAME_FRIENDS_LIST_EMPTY_DESCRIPTION')}
      />
    )
  }

  return (
    <div className="player-friends-list" role="list">
      {friends.map((friend) => (
        <GameListItem
          key={friend.friendCode}
          className="player-friends-list-item"
        >
          <span className="game-list-item-leading player-friends-list-avatar">
            <FaUser aria-hidden="true" />
          </span>
          <span className="game-list-item-copy">
            <strong className="game-list-item-title">{friend.name}</strong>
            <span className="game-list-item-description">
              {formatFriendCode(friend.friendCode)}
            </span>
          </span>
        </GameListItem>
      ))}
    </div>
  )
}
