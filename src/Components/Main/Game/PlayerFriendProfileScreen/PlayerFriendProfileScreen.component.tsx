import type { PlayerFriend } from '../../../../Types'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { PlayerFriendProfileActions } from '../PlayerFriendProfileActions'
import { PlayerProfileIdentity } from '../PlayerProfileIdentity'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerFriendProfileScreen.style.css'

const FRIEND_PROFILE_CLASS_NAME =
  'player-profile-screen player-friend-profile-screen game-screen-surface'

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
      className={FRIEND_PROFILE_CLASS_NAME}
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
