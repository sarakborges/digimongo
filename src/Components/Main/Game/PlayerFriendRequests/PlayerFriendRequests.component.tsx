import { useState } from 'react'

import type { PlayerFriendRequest } from '../../../../Types'

import { GameTabs } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { PlayerFriendRequestItem } from '../PlayerFriendRequestItem'

import { getTexts } from '../../../../Helpers/Language'
import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'

import './PlayerFriendRequests.style.css'

type PlayerFriendRequestsProps = {
  sent: PlayerFriendRequest[]
  received: PlayerFriendRequest[]
  disabled: boolean
  onAccept: (requestId: string) => void
  onReject: (requestId: string) => void
  onCancel: (requestId: string) => void
}

export function PlayerFriendRequests({
  sent,
  received,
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
  const requests = activeTab === 'received' ? received : sent
  const swipe = useGameTabsSwipe({
    activeTab,
    tabValues: tabs.map((tab) => tab.value),
    onChange: setActiveTab
  })

  return (
    <div
      className="player-friend-requests"
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
    >
      <GameTabs
        activeTab={activeTab}
        tabs={tabs}
        ariaLabel={getTexts('GAME_FRIENDS_REQUESTS_TABS_LABEL')}
        onChange={setActiveTab}
      />
      <div className="player-friend-requests-list">
        {requests.length === 0 ? (
          <p className="player-friends-empty">
            {getTexts(
              activeTab === 'received'
                ? 'GAME_FRIENDS_RECEIVED_EMPTY'
                : 'GAME_FRIENDS_SENT_EMPTY'
            )}
          </p>
        ) : (
          requests.map((request) => (
            <PlayerFriendRequestItem
              key={request.id}
              request={request}
              mode={activeTab}
              disabled={disabled}
              onAccept={onAccept}
              onReject={onReject}
              onCancel={onCancel}
            />
          ))
        )}
      </div>
    </div>
  )
}
