import { getTexts } from '@/Helpers/Language'
import {
  PlayerFriendProfileContext,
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
  const profileState = usePlayerFriendProfile(friend.id)

  return (
    <PlayerFriendProfileContext.Provider
      value={{ ...profileState, friend, onBack }}
    >
      <GameScreenContentPanel
        enterAnimation="slide-in-from-right"
        controlsPlacement="overlay"
        controls={<PlayerFriendProfileActions />}
        aria-label={getTexts('GAME_FRIENDS_PROFILE_LABEL')}
        role="tabpanel"
      >
        <GameScreenScrollArea>
          <PlayerProfileIdentity
            name={profileState.profile?.name ?? friend.name}
            readOnly
          />
          {profileState.profile && (
            <PlayerProfileLevelProgress
              experience={profileState.profile.experience}
              showProgress={false}
            />
          )}
        </GameScreenScrollArea>
      </GameScreenContentPanel>
    </PlayerFriendProfileContext.Provider>
  )
}
