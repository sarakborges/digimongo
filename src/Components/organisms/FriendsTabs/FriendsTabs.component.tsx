import { useEffect, useState } from 'react'

import { getTexts } from '@/Helpers/Language'
import { usePlayerFriends } from '@/Helpers/Systems/Friends'

import { SwipeTabPanel } from '@/Components/Main/Game/SwipeTabPanel'
import type { TabOption } from '@/Components/Main/Game/TabBar'
import { PlayerFriendAdd } from '@/Components/Main/Game/PlayerFriendAdd'
import { FriendRequestsPanel } from '@/Components/organisms/FriendRequestsPanel'
import { FriendList } from '@/Components/organisms/FriendList'
import type {
  FriendsTab,
  FriendsTabsProps
} from '@/Components/organisms/FriendsTabs/FriendsTabs.type'

export function FriendsTabs(props: FriendsTabsProps) {
  const [activeTab, setActiveTab] = useState<FriendsTab>('list')
  const friendsState = usePlayerFriends()
  const friends = friendsState?.friends ?? []
  const tabs: TabOption<FriendsTab>[] = [
    { value: 'list', label: getTexts('GAME_FRIENDS_TAB_LIST') },
    { value: 'requests', label: getTexts('GAME_FRIENDS_TAB_REQUESTS') },
    { value: 'add', label: getTexts('GAME_FRIENDS_TAB_ADD') }
  ]
  const shouldShowSortControl = activeTab === 'list' && friends.length > 0

  useEffect(() => {
    props.onSortControlVisibilityChange(shouldShowSortControl)
  }, [props.onSortControlVisibilityChange, shouldShowSortControl])

  return (
    <SwipeTabPanel
      activeTab={activeTab}
      tabs={tabs}
      onChange={setActiveTab}
      onBoundarySwipe={props.onBoundarySwipe}
      renderPage={(tab) => {
        if (tab === 'list') {
          return (
            <FriendList
              friends={friends}
              sortDirection={props.friendSortDirection}
              sortMethod={props.friendSortMethod}
              onSelect={props.onSelectFriend}
            />
          )
        }

        if (tab === 'requests') {
          return <FriendRequestsPanel />
        }

        return <PlayerFriendAdd />
      }}
    />
  )
}
