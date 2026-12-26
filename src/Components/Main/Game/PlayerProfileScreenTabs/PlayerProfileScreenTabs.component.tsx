import { useState } from 'react'

import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameSwipePages } from '../GameSwipePages'
import { GameTabs } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { PlayerProfileScreenTabContent } from '../PlayerProfileScreenTabContent'
import type { PlayerProfileScreenTabsProps } from './PlayerProfileScreenTabs.type'

import { getTexts } from '../../../../Helpers/Language'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'

export function PlayerProfileScreenTabs(props: PlayerProfileScreenTabsProps) {
  const [activeTab, setActiveTab] = useState<'me' | 'friends'>('me')
  const [friendsListResetKey, setFriendsListResetKey] = useState(0)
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
  const handleTabChange = (tab: 'me' | 'friends') => {
    setActiveTab(tab)

    if (tab === 'friends') {
      props.onSelectFriend(null)
      setFriendsListResetKey((current) => current + 1)
    }
  }

  return (
    <GameScreenContentPanel
      touchAction="pan-y"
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
        onChange={handleTabChange}
      />
      <GameSwipePages
        items={tabValues}
        activeIndex={tabValues.indexOf(activeTab)}
        getKey={(item) => item}
        pageStyle={swipe.pageStyle}
        interactionState={swipe.interactionState}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderPage={(tab) => (
          <PlayerProfileScreenTabContent
            {...props}
            tab={tab}
            friendsListResetKey={friendsListResetKey}
            isFriendsTabActive={
              activeTab === 'friends' && !props.selectedFriend
            }
            onBoundarySwipe={swipe.handleBoundarySwipe}
          />
        )}
      />
    </GameScreenContentPanel>
  )
}
