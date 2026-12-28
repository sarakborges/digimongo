import { useState } from 'react'

import { getTexts } from '@/Helpers/Language'

import { GameSwipeTabPanel } from '@/Components/Main/Game/GameSwipeTabPanel'
import type { GameTabOption } from '@/Components/Main/Game/GameTabs'
import { PlayerProfileScreenTabContent } from '@/Components/Main/Game/PlayerProfileScreenTabContent'
import type { PlayerProfileScreenTabsProps } from '@/Components/Main/Game/PlayerProfileScreenTabs/PlayerProfileScreenTabs.type'

export function PlayerProfileScreenTabs(props: PlayerProfileScreenTabsProps) {
  const [activeTab, setActiveTab] = useState<'me' | 'friends'>('me')
  const [friendsListResetKey, setFriendsListResetKey] = useState(0)
  const tabs: GameTabOption<'me' | 'friends'>[] = [
    { value: 'me', label: getTexts('GAME_PLAYER_PROFILE_TAB_ME') },
    { value: 'friends', label: getTexts('GAME_PLAYER_PROFILE_TAB_FRIENDS') }
  ]

  const handleTabSelect = (tab: 'me' | 'friends') => {
    if (tab === 'friends') {
      props.onSelectFriend(null)
      setFriendsListResetKey((current) => current + 1)
    }
  }

  return (
    <GameSwipeTabPanel
      activeTab={activeTab}
      tabs={tabs}
      ariaLabel={getTexts('GAME_PLAYER_PROFILE_LABEL')}
      onChange={setActiveTab}
      onTabSelect={handleTabSelect}
      renderPage={(tab, onBoundarySwipe) => (
        <PlayerProfileScreenTabContent
          {...props}
          tab={tab}
          friendsListResetKey={friendsListResetKey}
          isFriendsTabActive={activeTab === 'friends' && !props.selectedFriend}
          onBoundarySwipe={onBoundarySwipe}
        />
      )}
    />
  )
}
