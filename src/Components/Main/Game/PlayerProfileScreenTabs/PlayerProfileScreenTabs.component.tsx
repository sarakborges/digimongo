import { useState } from 'react'

import { getTexts } from '@/Helpers/Language'
import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { GameSwipeTabPanel } from '@/Components/Main/Game/GameSwipeTabPanel'
import type { GameTabOption } from '@/Components/Main/Game/GameTabs'
import { PlayerProfileScreenTabContent } from '@/Components/Main/Game/PlayerProfileScreenTabContent'
import type { PlayerProfileScreenTabsProps } from '@/Components/Main/Game/PlayerProfileScreenTabs/PlayerProfileScreenTabs.type'

export function PlayerProfileScreenTabs({
  notifyGameEvent,
  selectedFriend,
  onSelectFriend,
  friendSortMethod,
  friendSortDirection,
  onSortControlVisibilityChange
}: PlayerProfileScreenTabsProps) {
  const { profile, renamePlayerName } = usePlayerProfile()
  const [activeTab, setActiveTab] = useState<'me' | 'friends'>('me')
  const [friendsListResetKey, setFriendsListResetKey] = useState(0)
  if (!profile) return null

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
      renderPage={(tab, onBoundarySwipe) => (
        <PlayerProfileScreenTabContent
          tab={tab}
          friendsListResetKey={friendsListResetKey}
          name={profile.name}
          experience={profile.experience}
          digitalEnergy={profile.digitalEnergy}
          codeFragments={profile.codeFragments}
          discoveredPatternsCount={profile.discoveredPatterns.length}
          statistics={profile.statistics}
          dailyStreaks={
            profile.dailyStreaks ?? {
              captures: { lastDate: '', days: 0 },
              accessPoints: { lastDate: '', days: 0 }
            }
          }
          onRenamePlayerName={renamePlayerName}
          notifyGameEvent={notifyGameEvent}
          selectedFriend={selectedFriend}
          onSelectFriend={onSelectFriend}
          friendSortMethod={friendSortMethod}
          friendSortDirection={friendSortDirection}
          onSortControlVisibilityChange={onSortControlVisibilityChange}
          isFriendsTabActive={activeTab === 'friends' && !selectedFriend}
          onBoundarySwipe={onBoundarySwipe}
        />
      )}
    />
  )
}
