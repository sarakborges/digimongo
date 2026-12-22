import type { FC } from 'react'

import type {
  GameNotification,
  PlayerDailyStreaks,
  PlayerProfileStatistics
} from '../../../../Types'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameScreenLayout } from '../GameScreenLayout'
import { PlayerFriendsSortButton } from '../PlayerFriendsSortButton'
import { PlayerProfileScreenTabs } from '../PlayerProfileScreenTabs'

import { getTexts } from '../../../../Helpers/Language'
import { usePlayerProfileScreenState } from '../../../../Helpers/Systems/Profile'

import './PlayerProfileScreen.style.css'

type PlayerProfileScreenProps = {
  name: string
  experience: number
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  statistics: PlayerProfileStatistics
  dailyStreaks: PlayerDailyStreaks
  onRenamePlayerName: (name: string) => boolean | Promise<boolean>
  notifyGameEvent: (notification: GameNotification) => void
  onClose: () => void
}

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
      className={[
        'player-profile-screen',
        'game-screen-surface',
        screen.selectedFriend ? 'player-profile-screen-friend-selected' : ''
      ]
        .filter(Boolean)
        .join(' ')}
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
