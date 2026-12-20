import { useState } from 'react'

import type { GameNotification } from '../../../../Types'
import { GameTabs, GameTabsSwipePages } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { PlayerFriendAdd } from '../PlayerFriendAdd'
import { PlayerFriendRequests } from '../PlayerFriendRequests'
import { PlayerFriendsList } from '../PlayerFriendsList'

import { getTexts } from '../../../../Helpers/Language'
import { usePlayerFriendActions } from '../../../../Helpers/Systems/Friends'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'

import './PlayerProfileFriends.style.css'

type PlayerFriendsTab = 'list' | 'requests' | 'add'

type PlayerProfileFriendsProps = {
  notifyGameEvent: (notification: GameNotification) => void
  onBoundarySwipe: (direction: -1 | 1) => boolean
}

export function PlayerProfileFriends({
  notifyGameEvent,
  onBoundarySwipe
}: PlayerProfileFriendsProps) {
  const [activeTab, setActiveTab] = useState<PlayerFriendsTab>('list')
  const {
    friends,
    addFriend,
    acceptRequest,
    rejectRequest,
    cancelRequest,
    removeFriend
  } = usePlayerFriendActions({ notifyGameEvent })
  const tabs: GameTabOption<PlayerFriendsTab>[] = [
    { value: 'list', label: getTexts('GAME_FRIENDS_TAB_LIST') },
    { value: 'requests', label: getTexts('GAME_FRIENDS_TAB_REQUESTS') },
    { value: 'add', label: getTexts('GAME_FRIENDS_TAB_ADD') }
  ]
  const tabValues = tabs.map((tab) => tab.value)
  const swipe = useGameTabsSwipe({
    activeTab,
    tabValues,
    onNavigate: setActiveTab,
    onBoundarySwipe
  })

  return (
    <div
      className="player-profile-friends game-screen-tab-panel"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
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
      <GameTabsSwipePages
        activeTab={activeTab}
        tabValues={tabValues}
        pageStyle={swipe.pageStyle}
        interactionClass={swipe.interactionClass}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderTab={(tab) =>
          tab === 'list' ? (
            <PlayerFriendsList
              friends={friends.friends?.friends ?? []}
              disabled={friends.isBusy}
              onRemove={removeFriend}
            />
          ) : tab === 'requests' ? (
            <PlayerFriendRequests
              onBoundarySwipe={swipe.handleBoundarySwipe}
              sent={friends.friends?.sentRequests ?? []}
              received={friends.friends?.receivedRequests ?? []}
              disabled={friends.isBusy}
              onAccept={acceptRequest}
              onReject={rejectRequest}
              onCancel={cancelRequest}
            />
          ) : (
            <PlayerFriendAdd
              friendCode={friends.friends?.friendCode ?? ''}
              disabled={friends.isBusy}
              onAdd={addFriend}
              notifyGameEvent={notifyGameEvent}
            />
          )
        }
      />
    </div>
  )
}
