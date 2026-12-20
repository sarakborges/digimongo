import { Button } from '../../../../DesignSystem/Button'
import { GameListItem } from '../../../../DesignSystem/GameListItem'
import type { PlayerFriend } from '../../../../Types'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { FaTrashCan, FaUser } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'
import { formatFriendCode } from '../../../../Helpers/Systems/Friends'

import './PlayerFriendsList.style.css'

type PlayerFriendsListProps = {
  friends: PlayerFriend[]
  disabled: boolean
  onRemove: (friendshipId: string) => void
}

export function PlayerFriendsList({
  friends,
  disabled,
  onRemove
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
        <GameListItem key={friend.id} className="player-friends-list-item">
          <span className="game-list-item-leading player-friends-list-avatar">
            <FaUser aria-hidden="true" />
          </span>
          <span className="game-list-item-copy">
            <strong className="game-list-item-title">{friend.name}</strong>
            <span className="game-list-item-description">
              {formatFriendCode(friend.friendCode)}
            </span>
          </span>
          <span className="game-list-item-trailing">
            <Button
              type="button"
              size="control"
              variant="secondary"
              className="player-friends-list-remove"
              aria-label={getTexts('GAME_FRIENDS_REMOVE_FRIEND_LABEL', {
                '{{NAME}}': friend.name
              })}
              title={getTexts('GAME_FRIENDS_REMOVE_FRIEND_LABEL', {
                '{{NAME}}': friend.name
              })}
              disabled={disabled}
              onClick={() => onRemove(friend.id)}
            >
              <FaTrashCan aria-hidden="true" />
            </Button>
          </span>
        </GameListItem>
      ))}
    </GameScreenScrollArea>
  )
}
