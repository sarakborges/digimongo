import { useState } from 'react'

import { usePlayerProfileScreenStore } from '@/Stores/PlayerProfileScreen.Store'

import { getTexts } from '@/Helpers/Language/Index'
import { usePlayerFriends } from '@/Helpers/Systems/Friends/Index'

import type { TabOption } from '@/Components/Molecules/TabBar/Index'
import { FriendProfile } from '@/Components/Organisms/FriendProfile/Index'
import { FriendsTabs } from '@/Components/Organisms/FriendsTabs/Index'
import { ProfileOverview } from '@/Components/Organisms/ProfileOverview/Index'
import { SwipeTabPanel } from '@/Components/Organisms/SwipeTabPanel/Index'

export function ProfileTabs() {
  const [activeTab, setActiveTab] = useState<'me' | 'friends'>('me')
  const [friendsListResetKey, setFriendsListResetKey] = useState(0)
  const selectedFriendId = usePlayerProfileScreenStore(
    (state) => state.selectedFriendId
  )
  const selectFriend = usePlayerProfileScreenStore(
    (state) => state.selectFriend
  )
  const friends = usePlayerFriends()
  const friend = selectedFriendId
    ? (friends?.friends.find(({ id }) => id === selectedFriendId) ?? null)
    : null
  const tabs: TabOption<'me' | 'friends'>[] = [
    { value: 'me', label: getTexts('GAME_PLAYER_PROFILE_TAB_ME') },
    {
      value: 'friends',
      label: getTexts('GAME_PLAYER_PROFILE_TAB_FRIENDS'),
      onSelect: () => {
        selectFriend(null)
        setFriendsListResetKey((current) => current + 1)
      }
    }
  ]

  return (
    <SwipeTabPanel
      activeTab={activeTab}
      tabs={tabs}
      onChange={setActiveTab}
      renderPage={(tab, onBoundarySwipe) =>
        tab === 'me' ? (
          <ProfileOverview />
        ) : friend ? (
          <FriendProfile friend={friend} />
        ) : (
          <FriendsTabs
            key={friendsListResetKey}
            onBoundarySwipe={onBoundarySwipe}
          />
        )
      }
    />
  )
}
