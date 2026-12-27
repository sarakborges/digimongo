import { useState } from 'react'

import { getTexts } from '@/Helpers/Language'
import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs'

import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameSwipePages } from '@/Components/Main/Game/GameSwipePages'
import { GameTabs } from '@/Components/Main/Game/GameTabs'
import type { GameTabOption } from '@/Components/Main/Game/GameTabs'
import { PlayerProfileScreenTabContent } from '@/Components/Main/Game/PlayerProfileScreenTabContent'
import type { PlayerProfileScreenTabsProps } from '@/Components/Main/Game/PlayerProfileScreenTabs/PlayerProfileScreenTabs.type'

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
    swipe.navigateTo(tab)

    if (tab === 'friends') {
      props.onSelectFriend(null)
      setFriendsListResetKey((current) => current + 1)
    }
  }

  return (
    <GameScreenContentPanel
      variant="subtabs"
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
        targetIndex={swipe.targetIndex}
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
