import { type FC, useState } from 'react'

import type {
  GameNotification,
  PlayerDailyStreaks,
  PlayerFriend,
  PlayerProfileStatistics
} from '../../../../Types'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameScreenLayout } from '../GameScreenLayout'
import { PlayerFriendsSortButton } from '../PlayerFriendsSortButton'
import { PlayerProfileScreenTabs } from '../PlayerProfileScreenTabs'

import { getTexts } from '../../../../Helpers/Language'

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
  const [selectedFriend, setSelectedFriend] = useState<PlayerFriend | null>(
    null
  )
  const [friendSortDirection, setFriendSortDirection] = useState<
    'ascending' | 'descending'
  >('ascending')
  const [friendSortControlVisible, setFriendSortControlVisible] =
    useState(false)

  const handleClose = () => {
    if (selectedFriend) {
      setSelectedFriend(null)
      return
    }

    props.onClose()
  }
  const handleSelectFriend = (friend: PlayerFriend | null) => {
    setSelectedFriend(friend)
    if (friend) setFriendSortControlVisible(false)
  }
  const handleFriendSort = () => {
    setFriendSortDirection((direction) =>
      direction === 'ascending' ? 'descending' : 'ascending'
    )
  }

  return (
    <GameScreenLayout
      className={[
        'player-profile-screen',
        'game-screen-surface',
        selectedFriend ? 'player-profile-screen-friend-selected' : ''
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={getTexts('GAME_PLAYER_PROFILE_LABEL')}
      closeButton={
        <GameScreenBackButton
          ariaLabel={
            selectedFriend
              ? getTexts('GAME_FRIENDS_PROFILE_BACK_LABEL')
              : getTexts('GAME_CLOSE_MENU')
          }
          onClick={handleClose}
        />
      }
      controls={
        friendSortControlVisible && !selectedFriend ? (
          <PlayerFriendsSortButton
            sortDirection={friendSortDirection}
            onToggle={handleFriendSort}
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
        selectedFriend={selectedFriend}
        onSelectFriend={handleSelectFriend}
        friendSortDirection={friendSortDirection}
        onSortControlVisibilityChange={setFriendSortControlVisible}
      />
    </GameScreenLayout>
  )
}
