import type { FC } from 'react'

import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'
import { PlayerFriendsSortButton } from '@/Components/Main/Game/PlayerFriendsSortButton'
import { PlayerProfileScreenTabs } from '@/Components/Main/Game/PlayerProfileScreenTabs'
import type { PlayerProfileScreenProps } from '@/Components/Main/Game/PlayerProfileScreen/PlayerProfileScreen.type'

import { getTexts } from '@/Helpers/Language'
import { usePlayerProfileScreenState } from '@/Helpers/Systems/Profile'

export const PlayerProfileScreen: FC<PlayerProfileScreenProps> = (props) => {
  const screen = usePlayerProfileScreenState()
  const handleClose = () => {
    if (screen.selectedFriend) {
      screen.setSelectedFriend(null)
      return
    }

    props.onClose()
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
            sortDirection={screen.friendSortDirection}
            onToggle={screen.handleFriendSort}
          />
        ) : null
      }
    >
      <PlayerProfileScreenTabs
        name={props.name}
        experience={props.experience}
        digitalEnergy={props.digitalEnergy}
        codeFragments={props.codeFragments}
        discoveredPatternsCount={props.discoveredPatternsCount}
        statistics={props.statistics}
        dailyStreaks={props.dailyStreaks}
        onRenamePlayerName={props.onRenamePlayerName}
        notifyGameEvent={props.notifyGameEvent}
        selectedFriend={screen.selectedFriend}
        onSelectFriend={screen.handleSelectFriend}
        friendSortDirection={screen.friendSortDirection}
        onSortControlVisibilityChange={screen.setFriendSortControlVisible}
      />
    </GameScreenLayout>
  )
}
