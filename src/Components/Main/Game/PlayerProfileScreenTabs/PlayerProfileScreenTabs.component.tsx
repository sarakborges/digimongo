import { useState } from 'react'

import { getTexts } from '@/Helpers/Language'
import {
  PlayerFriendsContext,
  usePlayerFriendsContext
} from '@/Helpers/Systems/Friends'

import { GameSwipeTabPanel } from '@/Components/Main/Game/GameSwipeTabPanel'
import type { GameTabOption } from '@/Components/Main/Game/GameTabs'
import { PlayerFriendProfileScreen } from '@/Components/Main/Game/PlayerFriendProfileScreen'
import { PlayerProfileFriendsTabs } from '@/Components/Main/Game/PlayerProfileFriendsTabs'
import { PlayerProfileMeTab } from '@/Components/Main/Game/PlayerProfileMeTab'
import type { PlayerProfileScreenTabsProps } from '@/Components/Main/Game/PlayerProfileScreenTabs/PlayerProfileScreenTabs.type'

export function PlayerProfileScreenTabs({
  selectedFriend,
  onSelectFriend,
  friendSortMethod,
  friendSortDirection,
  onSortControlVisibilityChange
}: PlayerProfileScreenTabsProps) {
  const [activeTab, setActiveTab] = useState<'me' | 'friends'>('me')
  const [friendsListResetKey, setFriendsListResetKey] = useState(0)
  const { actions, notifyGameEvent } = usePlayerFriendsContext()
  const friend = selectedFriend
    ? actions.friends.friends?.friends.find(({ id }) => id === selectedFriend.id) ??
      selectedFriend
    : null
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
          <PlayerFriendsContext.Provider
            value={{
              actions,
              notifyGameEvent,
              isFriendsTabActive: activeTab === 'friends' && !friend
            }}
          >
            {friend ? (
              <PlayerFriendProfileScreen
                friend={friend}
                onBack={() => onSelectFriend(null)}
              />
            ) : (
              <PlayerProfileFriendsTabs
                key={friendsListResetKey}
                onSelectFriend={onSelectFriend}
                onBoundarySwipe={onBoundarySwipe}
                friendSortMethod={friendSortMethod}
                friendSortDirection={friendSortDirection}
                onSortControlVisibilityChange={onSortControlVisibilityChange}
              />
            )}
          </PlayerFriendsContext.Provider>
        )
      }
    />
  )
}
