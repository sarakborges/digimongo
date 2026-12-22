import { useState } from 'react'

import type {
  GameNotification,
  PlayerDailyStreaks,
  PlayerFriend,
  PlayerProfileStatistics
} from '../../../../Types'
import { GameTabs, GameTabsSwipePages } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { PlayerProfileScreenTabContent } from '../PlayerProfileScreenTabContent'

import { getTexts } from '../../../../Helpers/Language'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'

import './PlayerProfileScreenTabs.style.css'

type PlayerProfileScreenTabsProps = {
  name: string
  experience: number
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  statistics: PlayerProfileStatistics
  dailyStreaks: PlayerDailyStreaks
  onRenamePlayerName: (name: string) => boolean | Promise<boolean>
  notifyGameEvent: (notification: GameNotification) => void
  selectedFriend: PlayerFriend | null
  onSelectFriend: (friend: PlayerFriend | null) => void
  friendSortDirection: 'ascending' | 'descending'
  onSortControlVisibilityChange: (visible: boolean) => void
}

export function PlayerProfileScreenTabs(props: PlayerProfileScreenTabsProps) {
  const [activeTab, setActiveTab] = useState<'me' | 'friends'>('me')
  const tabs: GameTabOption<'me' | 'friends'>[] = [
    { value: 'me', label: getTexts('GAME_PLAYER_PROFILE_TAB_ME') },
    { value: 'friends', label: getTexts('GAME_PLAYER_PROFILE_TAB_FRIENDS') }
  ]
  const tabValues = tabs.map((tab) => tab.value)
  const swipe = useGameTabsSwipe({
    activeTab,
    tabValues,
    onNavigate: setActiveTab
  })

  return (
    <div
      className="player-profile-screen-tabs"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
    >
      <GameTabs
        activeTab={activeTab}
        tabs={tabs}
        ariaLabel={getTexts('GAME_PLAYER_PROFILE_LABEL')}
        onChange={setActiveTab}
      />
      <GameTabsSwipePages
        activeTab={activeTab}
        tabValues={tabValues}
        pageStyle={swipe.pageStyle}
        interactionClass={swipe.interactionClass}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderTab={(tab) => (
          <PlayerProfileScreenTabContent
            {...props}
            tab={tab}
            isFriendsTabActive={
              activeTab === 'friends' && !props.selectedFriend
            }
            onBoundarySwipe={swipe.handleBoundarySwipe}
          />
        )}
      />
    </div>
  )
}
