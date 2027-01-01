import { useEffect, useState } from 'react'

import { getTexts } from '@/Helpers/Language'
import { usePlayerFriends } from '@/Helpers/Systems/Friends/Index'
import { usePlayerProfileScreenStore } from '@/stores/playerProfileScreen.store'

import { SwipeTabPanel } from '@/Components/organisms/SwipeTabPanel'
import type { TabOption } from '@/Components/molecules/TabBar/Index'
import { FriendAdd } from '@/Components/organisms/FriendAdd/Index'
import { FriendRequestsPanel } from '@/Components/organisms/FriendRequestsPanel/Index'
import { FriendList } from '@/Components/organisms/FriendList/Index'
import type {
  FriendsTab,
  FriendsTabsProps
} from '@/Components/organisms/FriendsTabs/FriendsTabs.Type'

export function FriendsTabs({ onBoundarySwipe }: FriendsTabsProps) {
  const [activeTab, setActiveTab] = useState<FriendsTab>('list')
  const friendsState = usePlayerFriends()
  const setSortControlVisibility = usePlayerProfileScreenStore(
    (state) => state.setFriendSortControlVisible
  )
  const friends = friendsState?.friends ?? []
  const tabs: TabOption<FriendsTab>[] = [
    { value: 'list', label: getTexts('GAME_FRIENDS_TAB_LIST') },
    { value: 'requests', label: getTexts('GAME_FRIENDS_TAB_REQUESTS') },
    { value: 'add', label: getTexts('GAME_FRIENDS_TAB_ADD') }
  ]
  const shouldShowSortControl = activeTab === 'list' && friends.length > 0

  useEffect(() => {
    setSortControlVisibility(shouldShowSortControl)
  }, [setSortControlVisibility, shouldShowSortControl])

  return (
    <SwipeTabPanel
      activeTab={activeTab}
      tabs={tabs}
      onChange={setActiveTab}
      onBoundarySwipe={onBoundarySwipe}
      renderPage={(tab) => {
        if (tab === 'list') return <FriendList />
        if (tab === 'requests') return <FriendRequestsPanel />

        return <FriendAdd />
      }}
    />
  )
}
