import { useState } from 'react'

import { getTexts } from '@/Helpers/Language'

import { GameSwipeTabPanel } from '@/Components/Main/Game/GameSwipeTabPanel'
import type { GameTabOption } from '@/Components/Main/Game/GameTabs'
import { PlayerProfileFriends } from '@/Components/Main/Game/PlayerProfileFriends'
import { PlayerProfileMeTab } from '@/Components/Main/Game/PlayerProfileMeTab'
import type { PlayerProfileScreenTabsProps } from '@/Components/Main/Game/PlayerProfileScreenTabs/PlayerProfileScreenTabs.type'

export function PlayerProfileScreenTabs({
  notifyGameEvent,
  selectedFriend,
  onSelectFriend,
  friendSortMethod,
  friendSortDirection,
  onSortControlVisibilityChange
}: PlayerProfileScreenTabsProps) {
  const [activeTab, setActiveTab] = useState<'me' | 'friends'>('me')
  const [friendsListResetKey, setFriendsListResetKey] = useState(0)
  const tabs: GameTabOption<'me' | 'friends'>[] = [
    { value: 'me', label: getTexts('GAME_PLAYER_PROFILE_TAB_ME') },
    { value: 'friends', label: getTexts('GAME_PLAYER_PROFILE_TAB_FRIENDS') }
  ]

  return (
    <GameSwipeTabPanel
      activeTab={activeTab}
      tabs={tabs}
      ariaLabel={getTexts('GAME_PLAYER_PROFILE_LABEL')}
      onChange={setActiveTab}
      onTabSelect={(tab) => {
        if (tab === 'friends') {
          onSelectFriend(null)
          setFriendsListResetKey((current) => current + 1)
        }
      }}
      renderPage={(tab, onBoundarySwipe) =>
        tab === 'me' ? (
          <PlayerProfileMeTab />
        ) : (
          <PlayerProfileFriends
            notifyGameEvent={notifyGameEvent}
            friendsListResetKey={friendsListResetKey}
            selectedFriend={selectedFriend}
            onSelectFriend={onSelectFriend}
            onBoundarySwipe={onBoundarySwipe}
            friendSortMethod={friendSortMethod}
            friendSortDirection={friendSortDirection}
            isFriendsTabActive={activeTab === 'friends' && !selectedFriend}
            onSortControlVisibilityChange={onSortControlVisibilityChange}
          />
        )
      }
    />
  )
}
