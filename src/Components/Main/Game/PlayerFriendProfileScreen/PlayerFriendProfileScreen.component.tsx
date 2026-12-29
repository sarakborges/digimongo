import { getTexts } from '@/Helpers/Language'
import {
  usePlayerFriendActionsContext,
  usePlayerFriendProfile
} from '@/Helpers/Systems/Friends'

import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import { PlayerFriendProfileActions } from '@/Components/Main/Game/PlayerFriendProfileActions'
import type { PlayerFriendProfileScreenProps } from '@/Components/Main/Game/PlayerFriendProfileScreen/PlayerFriendProfileScreen.type'
import { PlayerProfileIdentity } from '@/Components/Main/Game/PlayerProfileIdentity'
import { PlayerProfileLevelProgress } from '@/Components/Main/Game/PlayerProfileLevelProgress'

export function PlayerFriendProfileScreen({
  friend,
  onBack
}: PlayerFriendProfileScreenProps) {
  const { actions, notifyGameEvent } = usePlayerFriendActionsContext()
  const { profile, isBusy, sendGift, openGift } = usePlayerFriendProfile(
    friend.id
  )

  return (
    <GameScreenContentPanel
      enterAnimation="slide-in-from-right"
      controlsPlacement="overlay"
      controls={
        <PlayerFriendProfileActions
          profile={profile}
          isBusy={isBusy}
          onSendGift={sendGift}
          onOpenGift={openGift}
          friendshipId={friend.friendshipId}
          onRemoveFriend={actions.removeFriend}
          notifyGameEvent={notifyGameEvent}
          onBack={onBack}
        />
      }
      aria-label={getTexts('GAME_FRIENDS_PROFILE_LABEL')}
      role="tabpanel"
    >
      <GameScreenScrollArea>
        <PlayerProfileIdentity name={profile?.name ?? friend.name} readOnly />
        {profile && (
          <PlayerProfileLevelProgress
            experience={profile.experience}
            showProgress={false}
          />
        )}
      </GameScreenScrollArea>
    </GameScreenContentPanel>
  )
}
