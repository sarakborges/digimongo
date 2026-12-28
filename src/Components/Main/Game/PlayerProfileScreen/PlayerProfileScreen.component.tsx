import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'
import {
  usePlayerProfile,
  usePlayerProfileScreenState
} from '@/Helpers/Systems/Profile'

import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'
import { PlayerFriendsSortButton } from '@/Components/Main/Game/PlayerFriendsSortButton'
import type { PlayerProfileScreenProps } from '@/Components/Main/Game/PlayerProfileScreen/PlayerProfileScreen.type'
import { PlayerProfileScreenTabs } from '@/Components/Main/Game/PlayerProfileScreenTabs'

export const PlayerProfileScreen: FC<PlayerProfileScreenProps> = ({
  notifyGameEvent,
  onClose
}) => {
  const { profile, renamePlayerName } = usePlayerProfile()
  const screen = usePlayerProfileScreenState()
  if (!profile) return null
  const handleClose = () => {
    if (screen.selectedFriend) {
      screen.setSelectedFriend(null)
      return
    }

    onClose()
  }

  return (
    <GameScreenLayout
      enterAnimation="fade"
      aria-label={getTexts('GAME_PLAYER_PROFILE_LABEL')}
      closeButton={
        <GameScreenBackButton
          ariaLabel={
            screen.selectedFriend
              ? getTexts('GAME_FRIENDS_PROFILE_BACK_LABEL')
              : getTexts('GAME_CLOSE_MENU')
          }
          onClick={handleClose}
        />
      }
      controls={
        screen.friendSortControlVisible && !screen.selectedFriend ? (
          <PlayerFriendsSortButton
            sortMethod={screen.friendSortMethod}
            sortDirection={screen.friendSortDirection}
            onSortChange={screen.handleFriendSort}
          />
        ) : null
      }
    >
      <PlayerProfileScreenTabs
        name={profile.name}
        experience={profile.experience}
        digitalEnergy={profile.digitalEnergy}
        codeFragments={profile.codeFragments}
        discoveredPatternsCount={profile.discoveredPatterns.length}
        statistics={profile.statistics}
        dailyStreaks={
          profile.dailyStreaks ?? {
            captures: { lastDate: '', days: 0 },
            accessPoints: { lastDate: '', days: 0 }
          }
        }
        onRenamePlayerName={renamePlayerName}
        notifyGameEvent={notifyGameEvent}
        selectedFriend={screen.selectedFriend}
        onSelectFriend={screen.handleSelectFriend}
        friendSortMethod={screen.friendSortMethod}
        friendSortDirection={screen.friendSortDirection}
        onSortControlVisibilityChange={screen.setFriendSortControlVisible}
      />
    </GameScreenLayout>
  )
}
