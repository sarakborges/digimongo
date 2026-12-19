import type { FC } from 'react'

import type {
  GameNotification,
  PlayerDailyStreaks,
  PlayerProfileStatistics
} from '../../../../Types'
import { GameScreenBackButton } from '../GameScreenBackButton'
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

export const PlayerProfileScreen: FC<PlayerProfileScreenProps> = (props) => (
  <section
    className="player-profile-screen game-screen-surface"
    aria-label={getTexts('GAME_PLAYER_PROFILE_LABEL')}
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
    />
    <GameScreenBackButton
      ariaLabel={getTexts('GAME_CLOSE_MENU')}
      onClick={props.onClose}
    />
  </section>
)
