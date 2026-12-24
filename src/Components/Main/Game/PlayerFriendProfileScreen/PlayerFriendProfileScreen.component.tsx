import type { GameNotification, PlayerFriend } from '../../../../Types'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { PlayerFriendProfileActions } from '../PlayerFriendProfileActions'
import { PlayerProfileIdentity } from '../PlayerProfileIdentity'
import { PlayerProfileLevelProgress } from '../PlayerProfileLevelProgress'

import { getTexts } from '../../../../Helpers/Language'
import { usePlayerFriendProfile } from '../../../../Helpers/Systems/Friends'

import './PlayerFriendProfileScreen.style.css'

type PlayerFriendProfileScreenProps = {
  friend: PlayerFriend
  onBack: () => void
  onRemoveFriend: (friendshipId: string) => Promise<boolean>
  notifyGameEvent: (notification: GameNotification) => void
}

export function PlayerFriendProfileScreen({
  friend,
  onBack,
  onRemoveFriend,
  notifyGameEvent
}: PlayerFriendProfileScreenProps) {
  const { profile, isBusy, sendGift, openGift } = usePlayerFriendProfile(
    friend.id
  )

  return (
    <GameScreenContentPanel
      className="player-friend-profile-screen"
      aria-label={getTexts('GAME_FRIENDS_PROFILE_LABEL')}
      role="tabpanel"
    >
      <GameScreenScrollArea
        className="player-friend-profile-content"
        gutter="none"
      >
        <PlayerProfileIdentity name={profile?.name ?? friend.name} readOnly />
        {profile && (
          <PlayerProfileLevelProgress
            experience={profile.experience}
            showProgress={false}
          />
        )}
      </GameScreenScrollArea>
      <div className="player-friend-profile-controls">
        <PlayerFriendProfileActions
          profile={profile}
          isBusy={isBusy}
          onSendGift={sendGift}
          onOpenGift={openGift}
          friendshipId={friend.friendshipId}
          onRemoveFriend={onRemoveFriend}
          notifyGameEvent={notifyGameEvent}
          onBack={onBack}
        />
      </div>
    </GameScreenContentPanel>
  )
}
