import { type FC, useState } from 'react'

import type {
  PlayerDailyStreaks,
  PlayerProfileStatistics
} from '../../../../Types'

import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameTabs } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { PlayerProfileActivity } from '../PlayerProfileActivity'
import { PlayerProfileFriends } from '../PlayerProfileFriends'
import { PlayerProfileIdentity } from '../PlayerProfileIdentity'

import { getTexts } from '../../../../Helpers/Language'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'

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
  onToast: (message: string) => void
  onClose: () => void
}

export const PlayerProfileScreen: FC<PlayerProfileScreenProps> = ({
  name,
  experience,
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  statistics,
  dailyStreaks,
  onRenamePlayerName,
  onToast,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'me' | 'friends'>('me')
  const tabs: GameTabOption<'me' | 'friends'>[] = [
    { value: 'me', label: getTexts('GAME_PLAYER_PROFILE_TAB_ME') },
    { value: 'friends', label: getTexts('GAME_PLAYER_PROFILE_TAB_FRIENDS') }
  ]
  const swipe = useGameTabsSwipe({
    activeTab,
    tabValues: tabs.map((tab) => tab.value),
    onChange: setActiveTab
  })

  return (
    <section
      className="player-profile-screen game-screen-surface"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      aria-label={getTexts('GAME_PLAYER_PROFILE_LABEL')}
    >
      <GameTabs
        activeTab={activeTab}
        tabs={tabs}
        ariaLabel={getTexts('GAME_PLAYER_PROFILE_LABEL')}
        onChange={setActiveTab}
      />
      {activeTab === 'me' ? (
        <div
          className="player-profile-screen-content game-screen-tab-panel"
          role="tabpanel"
        >
          <PlayerProfileIdentity name={name} onRename={onRenamePlayerName} />
          <PlayerProfileActivity
            experience={experience}
            digitalEnergy={digitalEnergy}
            codeFragments={codeFragments}
            discoveredPatternsCount={discoveredPatternsCount}
            statistics={statistics}
            dailyStreaks={dailyStreaks}
          />
        </div>
      ) : (
        <PlayerProfileFriends onToast={onToast} />
      )}
      <GameScreenBackButton
        ariaLabel={getTexts('GAME_CLOSE_MENU')}
        onClick={onClose}
      />
    </section>
  )
}
