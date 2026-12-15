import type { PlayerFriend } from '../../../../Types'

import { getTexts } from '../../../../Helpers/Language'
import { formatFriendCode } from '../../../../Helpers/Systems/Friends'

import './PlayerFriendsList.style.css'

type PlayerFriendsListProps = {
  friends: PlayerFriend[]
}

export function PlayerFriendsList({ friends }: PlayerFriendsListProps) {
  if (friends.length === 0) {
    return (
      <p className="player-friends-empty">
        {getTexts('GAME_FRIENDS_LIST_EMPTY')}
      </p>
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
