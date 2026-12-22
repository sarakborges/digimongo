import { useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { PlayerProfileFriendsTabsProps } from './PlayerProfileFriendsTabs.type'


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
