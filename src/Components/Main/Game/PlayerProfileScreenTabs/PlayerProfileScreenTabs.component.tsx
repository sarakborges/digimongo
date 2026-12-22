import { useState } from 'react'

import type {
  GameNotification,
  PlayerDailyStreaks,
  PlayerFriend,
  PlayerProfileStatistics
} from '../../../../Types'
import { GameTabs, GameTabsSwipePages } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { PlayerProfileFriends } from '../PlayerProfileFriends'
import { PlayerProfileMeTab } from '../PlayerProfileMeTab'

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

export function PlayerProfileScreenTabs({
  name,
  experience,
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  statistics,
  dailyStreaks,
  onRenamePlayerName,
  notifyGameEvent,
  selectedFriend,
  onSelectFriend,
  friendSortDirection,
  onSortControlVisibilityChange
}: PlayerProfileScreenTabsProps) {
  const [activeTab, setActiveTab] = useState<'me' | 'friends'>('me')
  const tabs: GameTabOption<'me' | 'friends'>[] = [
    { value: 'me', label: getTexts('GAME_PLAYER_PROFILE_TAB_ME') },
    { value: 'friends', label: getTexts('GAME_PLAYER_PROFILE_TAB_FRIENDS') }
  ]
  const tabValues = tabs.map((tab) => tab.value)
  const handleSelectFriend = (friend: PlayerFriend | null) => {
    if (friend) setActiveTab('friends')
    onSelectFriend(friend)
  }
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
        renderTab={(tab) =>
          tab === 'me' ? (
            <PlayerProfileMeTab
              name={name}
              experience={experience}
              digitalEnergy={digitalEnergy}
              codeFragments={codeFragments}
              discoveredPatternsCount={discoveredPatternsCount}
              statistics={statistics}
              dailyStreaks={dailyStreaks}
              onRenamePlayerName={onRenamePlayerName}
            />
          ) : (
            <PlayerProfileFriends
              notifyGameEvent={notifyGameEvent}
              onBoundarySwipe={swipe.handleBoundarySwipe}
              selectedFriend={selectedFriend}
              onSelectFriend={handleSelectFriend}
              friendSortDirection={friendSortDirection}
              isFriendsTabActive={activeTab === 'friends' && !selectedFriend}
              onSortControlVisibilityChange={onSortControlVisibilityChange}
            />
          )
        }
      />
    </div>
  )
}
