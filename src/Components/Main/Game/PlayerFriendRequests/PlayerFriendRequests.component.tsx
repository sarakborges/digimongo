import { useState } from 'react'

import type { PlayerFriendRequest } from '../../../../Types'
import { GameTabs, GameTabsSwipePages } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { PlayerFriendRequestsPage } from '../PlayerFriendRequestsPage'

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

const requestTabValues = ['received', 'sent'] as const

export function PlayerFriendRequests({
  sent,
  received,
  onBoundarySwipe,
  disabled,
  onAccept,
  onReject,
  onCancel
}: PlayerFriendRequestsProps) {
  const [activeTab, setActiveTab] =
    useState<(typeof requestTabValues)[number]>('received')
  const tabs: GameTabOption<(typeof requestTabValues)[number]>[] = [
    { value: 'received', label: getTexts('GAME_FRIENDS_REQUESTS_RECEIVED') },
    { value: 'sent', label: getTexts('GAME_FRIENDS_REQUESTS_SENT') }
  ]
  const swipe = useGameTabsSwipe({
    activeTab,
    tabValues: requestTabValues,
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
        tabValues={requestTabValues}
        pageStyle={swipe.pageStyle}
        interactionClass={swipe.interactionClass}
        onTransitionEnd={swipe.handleTransitionEnd}
        renderTab={(tab) => (
          <PlayerFriendRequestsPage
            requests={tab === 'received' ? received : sent}
            mode={tab}
            disabled={disabled}
            onAccept={onAccept}
            onReject={onReject}
            onCancel={onCancel}
          />
        )}
      />
    </div>
  )
}
