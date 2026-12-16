import { useState } from 'react'

import { getTexts } from '../../../../Helpers/Language'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'
import { usePlayerFriendActions } from '../../../../Helpers/Systems/Friends'

import { GameTabs } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { PlayerFriendAdd } from '../PlayerFriendAdd'
import { PlayerFriendRequests } from '../PlayerFriendRequests'
import { PlayerFriendsList } from '../PlayerFriendsList'

import './PlayerProfileFriends.style.css'

type PlayerFriendsTab = 'list' | 'requests' | 'add'

type PlayerProfileFriendsProps = {
  onToast: (message: string) => void
}

export function PlayerProfileFriends({ onToast }: PlayerProfileFriendsProps) {
  const [activeTab, setActiveTab] = useState<PlayerFriendsTab>('list')
  const { friends, addFriend, acceptRequest, rejectRequest, cancelRequest } =
    usePlayerFriendActions({ onToast })
  const tabs: GameTabOption<PlayerFriendsTab>[] = [
    { value: 'list', label: getTexts('GAME_FRIENDS_TAB_LIST') },
    { value: 'requests', label: getTexts('GAME_FRIENDS_TAB_REQUESTS') },
    { value: 'add', label: getTexts('GAME_FRIENDS_TAB_ADD') }
  ]
  const swipe = useGameTabsSwipe({
    activeTab,
    tabValues: tabs.map((tab) => tab.value),
    onChange: setActiveTab
  })

  return (
    <div
      className="player-profile-friends game-screen-tab-panel"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      role="tabpanel"
    >
      <GameTabs
        activeTab={activeTab}
        tabs={tabs}
        ariaLabel={getTexts('GAME_FRIENDS_TABS_LABEL')}
        onChange={setActiveTab}
      />
      {activeTab === 'list' && (
        <PlayerFriendsList friends={friends.friends?.friends ?? []} />
      )}
      {activeTab === 'requests' && (
        <PlayerFriendRequests
          sent={friends.friends?.sentRequests ?? []}
          received={friends.friends?.receivedRequests ?? []}
          disabled={friends.isBusy}
          onAccept={acceptRequest}
          onReject={rejectRequest}
          onCancel={cancelRequest}
        />
      )}
      {activeTab === 'add' && (
        <PlayerFriendAdd
          friendCode={friends.friends?.friendCode ?? ''}
          disabled={friends.isBusy}
          onAdd={addFriend}
        />
      )}
    </div>
  )
}
