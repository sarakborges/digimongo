import type { PlayerFriend } from '../../../../Types'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { PlayerProfileIdentity } from '../PlayerProfileIdentity'
import { PlayerFriendProfileActions } from '../PlayerFriendProfileActions'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerFriendProfileScreen.style.css'

type PlayerFriendProfileScreenProps = {
  friend: PlayerFriend
  onBack: () => void
  onRemoveFriend: (friendshipId: string) => Promise<boolean>
}

export function PlayerFriendProfileScreen({
  friend,
  onBack,
  onRemoveFriend
}: PlayerFriendProfileScreenProps) {
  return (
    <section
      className="player-profile-screen player-friend-profile-screen game-screen-surface"
      aria-label={getTexts('GAME_FRIENDS_PROFILE_LABEL')}
    >
      <PlayerProfileIdentity name={friend.name} readOnly />
      <PlayerFriendProfileActions
        friendId={friend.id}
        friendshipId={friend.friendshipId}
        onRemoveFriend={onRemoveFriend}
        onBack={onBack}
      />
      <GameScreenBackButton
        ariaLabel={getTexts('GAME_FRIENDS_PROFILE_BACK_LABEL')}
        onClick={onBack}
      />
    </section>
  )
}
