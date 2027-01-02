import { useEffect, useState } from 'react'

import type { FriendsTab, FriendsTabsProps } from './FriendsTabs.Type'
import { usePlayerProfileScreenStore } from '@/Stores/PlayerProfileScreen.Store'

import { getTexts } from '@/Helpers/Language/Index'
import { usePlayerFriends } from '@/Helpers/Systems/Friends/Index'

import type { TabOption } from '@/Components/Molecules/TabBar/Index'
import { FriendAdd } from '@/Components/Organisms/FriendAdd/Index'
import { FriendList } from '@/Components/Organisms/FriendList/Index'
import { FriendRequestsPanel } from '@/Components/Organisms/FriendRequestsPanel/Index'
import { SwipeTabPanel } from '@/Components/Organisms/SwipeTabPanel/Index'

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
