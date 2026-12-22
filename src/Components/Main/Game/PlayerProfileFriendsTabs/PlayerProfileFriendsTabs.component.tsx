import { useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type {
  GameNotification,
  PlayerFriend,
  PlayerFriendRequest
} from '../../../../Types'
import { GameTabs, GameTabsSwipePages } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { GameScreenLayout } from '../GameScreenLayout'
import { PlayerFriendAdd } from '../PlayerFriendAdd'
import { PlayerFriendRequests } from '../PlayerFriendRequests'
import { PlayerFriendsList } from '../PlayerFriendsList'
import { FaArrowDownAZ } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'

type PlayerFriendsTab = 'list' | 'requests' | 'add'

type PlayerProfileFriendsTabsProps = {
  friends: PlayerFriend[]
  sentRequests: PlayerFriendRequest[]
  receivedRequests: PlayerFriendRequest[]
  friendCode: string
  disabled: boolean
  notifyGameEvent: (notification: GameNotification) => void
  onSelectFriend: (friend: PlayerFriend) => void
  onAddFriend: (friendCode: string) => Promise<boolean>
  onAcceptRequest: (requestId: string) => Promise<void>
  onRejectRequest: (requestId: string) => Promise<void>
  onCancelRequest: (requestId: string) => Promise<void>
  onBoundarySwipe: (direction: -1 | 1) => boolean
}

export function PlayerProfileFriendsTabs(props: PlayerProfileFriendsTabsProps) {
  const [activeTab, setActiveTab] = useState<PlayerFriendsTab>('list')
  const [sortDirection, setSortDirection] = useState<
    'ascending' | 'descending'
  >('ascending')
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
    onBoundarySwipe: props.onBoundarySwipe
  })
  const directionKey =
    sortDirection === 'ascending'
      ? 'GAME_COLLECTION_SORT_ASCENDING'
      : 'GAME_COLLECTION_SORT_DESCENDING'
  const sortLabel = getTexts('GAME_FRIENDS_SORT_BUTTON_LABEL', {
    '{{DIRECTION}}': getTexts(directionKey)
  })

  return (
    <GameScreenLayout
      mode="embedded"
      className="player-profile-friends game-screen-tab-panel"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
      role="tabpanel"
      tabs={
        <GameTabs
          activeTab={activeTab}
          tabs={tabs}
          ariaLabel={getTexts('GAME_FRIENDS_TABS_LABEL')}
          onChange={setActiveTab}
        />
      }
      controlButtons={
        activeTab === 'list' && props.friends.length > 0 ? (
          <Button
            type="button"
            size="control"
            className="player-friends-list-sort"
            aria-label={sortLabel}
            title={sortLabel}
            onClick={() =>
              setSortDirection((direction) =>
                direction === 'ascending' ? 'descending' : 'ascending'
              )
            }
          >
            <FaArrowDownAZ aria-hidden="true" />
            <span aria-hidden="true">
              {sortDirection === 'ascending' ? '↑' : '↓'}
            </span>
          </Button>
        ) : null
      }
    >
      <GameTabsSwipePages
        activeTab={activeTab}
        tabValues={tabValues}
        pageStyle={swipe.pageStyle}
        interactionClass={swipe.interactionClass}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderTab={(tab) =>
          tab === 'list' ? (
            <PlayerFriendsList
              friends={props.friends}
              sortDirection={sortDirection}
              onSelect={props.onSelectFriend}
            />
          ) : tab === 'requests' ? (
            <PlayerFriendRequests
              sent={props.sentRequests}
              received={props.receivedRequests}
              disabled={props.disabled}
              onAccept={props.onAcceptRequest}
              onReject={props.onRejectRequest}
              onCancel={props.onCancelRequest}
            />
          ) : (
            <PlayerFriendAdd
              friendCode={props.friendCode}
              disabled={props.disabled}
              onAdd={props.onAddFriend}
              notifyGameEvent={props.notifyGameEvent}
            />
          )
        }
      />
    </GameScreenLayout>
  )
}
