import type { GameNotification, PlayerFriend } from '../../../../Types'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameScreenLayout } from '../GameScreenLayout'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { PlayerFriendProfileActions } from '../PlayerFriendProfileActions'
import { PlayerProfileIdentity } from '../PlayerProfileIdentity'
import { PlayerProfileLevelProgress } from '../PlayerProfileLevelProgress'

import { getTexts } from '../../../../Helpers/Language'
import { usePlayerFriendProfile } from '../../../../Helpers/Systems/Friends'

import './PlayerFriendProfileScreen.style.css'

const FRIEND_PROFILE_CLASS_NAME =
  'player-profile-screen player-friend-profile-screen game-screen-surface'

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
  const { profile, isLoading, isBusy, hasError, sendGift, openGift } =
    usePlayerFriendProfile(friend.id)

  return (
    <GameScreenLayout
      className={FRIEND_PROFILE_CLASS_NAME}
      aria-label={getTexts('GAME_FRIENDS_PROFILE_LABEL')}
      closeButton={
        <GameScreenBackButton
          ariaLabel={getTexts('GAME_FRIENDS_PROFILE_BACK_LABEL')}
          onClick={onBack}
        />
      }
      controls={
        <PlayerFriendProfileActions
          profile={profile}
          isLoading={isLoading}
          isBusy={isBusy}
          onSendGift={sendGift}
          onOpenGift={openGift}
          friendshipId={friend.friendshipId}
          onRemoveFriend={onRemoveFriend}
          notifyGameEvent={notifyGameEvent}
          onBack={onBack}
        />
      }
    >
      <GameScreenScrollArea
        className="player-profile-screen-content game-screen-tab-panel"
        gutter="none"
        role="tabpanel"
      >
        <PlayerProfileIdentity name={profile?.name ?? friend.name} readOnly />
        {profile && (
          <PlayerProfileLevelProgress
            experience={profile.experience}
            showProgress={false}
          />
        )}
        {isLoading && (
          <p className="player-friend-profile-feedback" role="status">
            {getTexts('GAME_FRIENDS_PROFILE_LOADING')}
          </p>
        )}
        {hasError && (
          <p className="player-friend-profile-feedback" role="alert">
            {getTexts('GAME_FRIENDS_PROFILE_ERROR')}
          </p>
        )}
      </GameScreenScrollArea>
    </GameScreenLayout>
  )
}
