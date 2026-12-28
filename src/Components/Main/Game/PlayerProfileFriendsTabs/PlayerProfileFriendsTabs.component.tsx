import { useEffect, useState } from 'react'

import { getTexts } from '@/Helpers/Language'
import { usePlayerCloudState } from '@/Helpers/Systems/PlayerCloud'

import { GameSwipeTabPanel } from '@/Components/Main/Game/GameSwipeTabPanel'
import type { GameTabOption } from '@/Components/Main/Game/GameTabs'
import { PlayerProfileFriendsTabPage } from '@/Components/Main/Game/PlayerProfileFriendsTabPage'
import type {
  PlayerFriendsTab,
  PlayerProfileFriendsTabsProps
} from '@/Components/Main/Game/PlayerProfileFriendsTabs/PlayerProfileFriendsTabs.type'

export function PlayerProfileFriendsTabs(props: PlayerProfileFriendsTabsProps) {
  const [activeTab, setActiveTab] = useState<PlayerFriendsTab>('list')
  const { data: friendsState } = usePlayerCloudState((state) => state.friends)
  const friends = friendsState?.friends ?? []
  const tabs: GameTabOption<PlayerFriendsTab>[] = [
    { value: 'list', label: getTexts('GAME_FRIENDS_TAB_LIST') },
    { value: 'requests', label: getTexts('GAME_FRIENDS_TAB_REQUESTS') },
    { value: 'add', label: getTexts('GAME_FRIENDS_TAB_ADD') }
  ]
  const shouldShowSortControl =
    props.isFriendsTabActive && activeTab === 'list' && friends.length > 0

  useEffect(() => {
    props.onSortControlVisibilityChange(shouldShowSortControl)
  }, [props.onSortControlVisibilityChange, shouldShowSortControl])

  return (
    <GameSwipeTabPanel
      activeTab={activeTab}
      tabs={tabs}
      ariaLabel={getTexts('GAME_FRIENDS_TABS_LABEL')}
      size="small"
      enterAnimation="slide-in-from-left"
      role="tabpanel"
      onChange={setActiveTab}
      onBoundarySwipe={props.onBoundarySwipe}
      renderPage={(tab) => (
        <PlayerProfileFriendsTabPage
          tab={tab}
          friends={friends}
          sentRequests={friendsState?.sentRequests ?? []}
          receivedRequests={friendsState?.receivedRequests ?? []}
          friendCode={friendsState?.friendCode ?? ''}
          disabled={props.disabled}
          notifyGameEvent={props.notifyGameEvent}
          onSelectFriend={props.onSelectFriend}
          onAddFriend={props.onAddFriend}
          onAcceptRequest={props.onAcceptRequest}
          onRejectRequest={props.onRejectRequest}
          onCancelRequest={props.onCancelRequest}
          friendSortMethod={props.friendSortMethod}
          friendSortDirection={props.friendSortDirection}
        />
      )}
    />
  )
}
