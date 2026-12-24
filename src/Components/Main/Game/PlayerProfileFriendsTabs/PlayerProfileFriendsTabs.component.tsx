import { useEffect, useState } from 'react'

import type {
  GameNotification,
  PlayerFriend,
  PlayerFriendRequest
} from '../../../../Types'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameTabs, GameTabsSwipePages } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { PlayerProfileFriendsTabPage } from '../PlayerProfileFriendsTabPage'

import { getTexts } from '../../../../Helpers/Language'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'

type PlayerFriendsTab = 'list' | 'requests' | 'add'

type PlayerProfileFriendsTabsProps = {
  friends: PlayerFriend[]
  sentRequests: PlayerFriendRequest[]
  receivedRequests: PlayerFriendRequest[]
  friendCode: string
  disabled: boolean
  notifyGameEvent: (notification: GameNotification) => void
  onSelectFriend: (friend: PlayerFriend) => void
  onAddFriend: (friendCode: string) => Promise<boolean>
  onAcceptRequest: (requestId: string) => Promise<void>
  onRejectRequest: (requestId: string) => Promise<void>
  onCancelRequest: (requestId: string) => Promise<void>
  onBoundarySwipe: (direction: -1 | 1) => boolean
  friendSortDirection: 'ascending' | 'descending'
  isFriendsTabActive: boolean
  onSortControlVisibilityChange: (visible: boolean) => void
}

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
      className="player-profile-friends-tabs"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      role="tabpanel"
    >
      <GameTabs
        activeTab={activeTab}
        tabs={tabs}
        ariaLabel={getTexts('GAME_FRIENDS_TABS_LABEL')}
        onChange={setActiveTab}
      />
      <GameTabsSwipePages
        activeTab={activeTab}
        tabValues={tabValues}
        pageStyle={swipe.pageStyle}
        interactionClass={swipe.interactionClass}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderTab={(tab) => (
          <PlayerProfileFriendsTabPage {...props} tab={tab} />
        )}
      />
    </GameScreenContentPanel>
  )
}
