import { useState } from 'react'

import { getTexts } from '@/Helpers/Language'
import { usePlayerFriends } from '@/Helpers/Systems/Friends'
import { usePlayerProfileScreenStore } from '@/stores/playerProfileScreen.store'

import { SwipeTabPanel } from '@/Components/organisms/SwipeTabPanel'
import type { TabOption } from '@/Components/molecules/TabBar'
import { FriendProfile } from '@/Components/organisms/FriendProfile'
import { FriendsTabs } from '@/Components/organisms/FriendsTabs'
import { ProfileOverview } from '@/Components/organisms/ProfileOverview'

export function ProfileTabs() {
  const [activeTab, setActiveTab] = useState<'me' | 'friends'>('me')
  const [friendsListResetKey, setFriendsListResetKey] = useState(0)
  const selectedFriend = usePlayerProfileScreenStore(
    (state) => state.selectedFriend
  )
  const selectFriend = usePlayerProfileScreenStore(
    (state) => state.selectFriend
  )
  const friends = usePlayerFriends()
  const friend = selectedFriend
    ? friends?.friends.find(({ id }) => id === selectedFriend.id) ??
      selectedFriend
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
          <FriendProfile
            friend={friend}
            onBack={() => selectFriend(null)}
          />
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
