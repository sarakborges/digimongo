import { GameTabsSwipePages } from '../GameTabs'
import { PlayerFriendAdd } from '../PlayerFriendAdd'
import { PlayerFriendRequests } from '../PlayerFriendRequests'
import { PlayerFriendsList } from '../PlayerFriendsList'

import type { PlayerProfileFriendsTabsContentProps } from '../PlayerProfileFriendsTabs/PlayerProfileFriendsTabs.type'

import './PlayerProfileFriendsTabsContent.style.css'

const tabValues = ['list', 'requests', 'add'] as const

export function PlayerProfileFriendsTabsContent({
  activeTab,
  sortDirection,
  pageStyle,
  interactionClass,
  onTransitionEnd,
  friends,
  sentRequests,
  receivedRequests,
  friendCode,
  disabled,
  notifyGameEvent,
  onSelectFriend,
  onAddFriend,
  onAcceptRequest,
  onRejectRequest,
  onCancelRequest
}: PlayerProfileFriendsTabsContentProps) {
  return (
    <GameTabsSwipePages
      activeTab={activeTab}
      tabValues={tabValues}
      pageStyle={pageStyle}
      interactionClass={interactionClass}
      onTransitionEnd={onTransitionEnd}
      renderTab={(tab) =>
        tab === 'list' ? (
          <PlayerFriendsList
            friends={friends}
            sortDirection={sortDirection}
            onSelect={onSelectFriend}
          />
        ) : tab === 'requests' ? (
          <PlayerFriendRequests
            sent={sentRequests}
            received={receivedRequests}
            disabled={disabled}
            onAccept={onAcceptRequest}
            onReject={onRejectRequest}
            onCancel={onCancelRequest}
          />
        ) : (
          <PlayerFriendAdd
            friendCode={friendCode}
            disabled={disabled}
            onAdd={onAddFriend}
            notifyGameEvent={notifyGameEvent}
          />
        )
      }
    />
  )
}
