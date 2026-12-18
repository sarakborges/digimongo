import { useState } from 'react'

import type { PlayerFriendRequest } from '../../../../Types'
import { GameListItem } from '../../../../DesignSystem/GameListItem'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { GameTabs, GameTabsSwipePages } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { PlayerFriendRequestItem } from '../PlayerFriendRequestItem'

import { getTexts } from '../../../../Helpers/Language'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'

import './PlayerFriendRequests.style.css'

type PlayerFriendRequestsProps = {
  sent: PlayerFriendRequest[]
  received: PlayerFriendRequest[]
  onBoundarySwipe: (direction: -1 | 1) => boolean
  disabled: boolean
  onAccept: (requestId: string) => void
  onReject: (requestId: string) => void
  onCancel: (requestId: string) => void
}

export function PlayerFriendRequests({
  sent,
  received,
  onBoundarySwipe,
  disabled,
  onAccept,
  onReject,
  onCancel
}: PlayerFriendRequestsProps) {
  const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received')
  const tabs: GameTabOption<'received' | 'sent'>[] = [
    { value: 'received', label: getTexts('GAME_FRIENDS_REQUESTS_RECEIVED') },
    { value: 'sent', label: getTexts('GAME_FRIENDS_REQUESTS_SENT') }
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
      className="player-friend-requests"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
    >
      <GameTabs
        activeTab={activeTab}
        tabs={tabs}
        ariaLabel={getTexts('GAME_FRIENDS_REQUESTS_TABS_LABEL')}
        onChange={setActiveTab}
      />
      <GameTabsSwipePages
        activeTab={activeTab}
        tabValues={tabValues}
        pageStyle={swipe.pageStyle}
        interactionClass={swipe.interactionClass}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderTab={(tab) => {
          const requests = tab === 'received' ? received : sent

          return (
            <div className="player-friend-requests-list" role="list">
              {requests.length === 0 ? (
                <div className="player-friend-requests-empty" role="listitem">
                  <DigimonCollectionEmptyState
                    title={getTexts(
                      tab === 'received'
                        ? 'GAME_FRIENDS_RECEIVED_EMPTY_TITLE'
                        : 'GAME_FRIENDS_SENT_EMPTY_TITLE'
                    )}
                    description={getTexts(
                      tab === 'received'
                        ? 'GAME_FRIENDS_RECEIVED_EMPTY_DESCRIPTION'
                        : 'GAME_FRIENDS_SENT_EMPTY_DESCRIPTION'
                    )}
                  />
                </div>
              ) : (
                requests.map((request) => (
                  <PlayerFriendRequestItem
                    key={request.id}
                    request={request}
                    mode={tab}
                    disabled={disabled}
                    onAccept={onAccept}
                    onReject={onReject}
                    onCancel={onCancel}
                  />
                ))
              )}
            </div>
          )
        }}
      />
    </div>
  )
}
