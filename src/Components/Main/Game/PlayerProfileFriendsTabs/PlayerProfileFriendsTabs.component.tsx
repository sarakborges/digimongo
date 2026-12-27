import { useEffect, useState } from 'react'

import { getTexts } from '@/Helpers/Language'
import { useGameTabsSwipe } from '@/Helpers/Systems/GameTabs'

import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameSwipePages } from '@/Components/Main/Game/GameSwipePages'
import { GameTabs } from '@/Components/Main/Game/GameTabs'
import type { GameTabOption } from '@/Components/Main/Game/GameTabs'
import { PlayerProfileFriendsTabPage } from '@/Components/Main/Game/PlayerProfileFriendsTabPage'
import type {
  PlayerFriendsTab,
  PlayerProfileFriendsTabsProps
} from '@/Components/Main/Game/PlayerProfileFriendsTabs/PlayerProfileFriendsTabs.type'

export function PlayerProfileFriendsTabs(props: PlayerProfileFriendsTabsProps) {
  const [activeTab, setActiveTab] = useState<PlayerFriendsTab>('list')
  const tabs: GameTabOption<PlayerFriendsTab>[] = [
    { value: 'list', label: getTexts('GAME_FRIENDS_TAB_LIST') },
    { value: 'requests', label: getTexts('GAME_FRIENDS_TAB_REQUESTS') },
    { value: 'add', label: getTexts('GAME_FRIENDS_TAB_ADD') }
  ]
  const tabValues = tabs.map((tab) => tab.value)
  const shouldShowSortControl =
    props.isFriendsTabActive && activeTab === 'list' && props.friends.length > 0
  const swipe = useGameTabsSwipe({
    activeTab,
    tabValues,
    onNavigate: setActiveTab,
    onBoundarySwipe: props.onBoundarySwipe
  })

  useEffect(() => {
    props.onSortControlVisibilityChange(shouldShowSortControl)
  }, [props.onSortControlVisibilityChange, shouldShowSortControl])

  return (
    <GameScreenContentPanel
      enterAnimation="slide-in-from-left"
      touchAction="pan-y"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      role="tabpanel"
      variant="subtabs"
    >
      <GameTabs
        activeTab={activeTab}
        tabs={tabs}
        ariaLabel={getTexts('GAME_FRIENDS_TABS_LABEL')}
        size="small"
        onChange={swipe.navigateTo}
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
          <PlayerProfileFriendsTabPage {...props} tab={tab} />
        )}
      />
    </GameScreenContentPanel>
  )
}
