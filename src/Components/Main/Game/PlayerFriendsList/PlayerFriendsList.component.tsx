import type { PlayerFriend } from '../../../../Types'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'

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
    <div className="player-friends-list">
      {friends.map((friend) => (
        <article className="player-friends-list-item" key={friend.friendCode}>
          <strong>{friend.name}</strong>
          <span>{formatFriendCode(friend.friendCode)}</span>
        </article>
      ))}
    </div>
  )
}
