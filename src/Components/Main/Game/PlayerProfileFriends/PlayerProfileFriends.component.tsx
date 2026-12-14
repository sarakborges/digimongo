import { useState } from 'react'

import { GameTabs } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'
import { PlayerFriendAdd } from '../PlayerFriendAdd'
import { PlayerFriendRequests } from '../PlayerFriendRequests'
import { PlayerFriendsList } from '../PlayerFriendsList'

import { getTexts } from '../../../../Helpers/Language'
import { usePlayerFriends } from '../../../../Helpers/Systems/Friends'

import './PlayerProfileFriends.style.css'

type PlayerFriendsTab = 'list' | 'requests' | 'add'

type PlayerProfileFriendsProps = {
  onToast: (message: string) => void
}

export function PlayerProfileFriends({ onToast }: PlayerProfileFriendsProps) {
  const [activeTab, setActiveTab] = useState<PlayerFriendsTab>('list')
  const friends = usePlayerFriends()
  const tabs: GameTabOption<PlayerFriendsTab>[] = [
    { value: 'list', label: getTexts('GAME_FRIENDS_TAB_LIST') },
    { value: 'requests', label: getTexts('GAME_FRIENDS_TAB_REQUESTS') },
    { value: 'add', label: getTexts('GAME_FRIENDS_TAB_ADD') }
  ]

  async function addFriend(friendCode: string): Promise<boolean> {
    try {
      if (await friends.sendFriendRequest(friendCode)) {
        onToast(getTexts('GAME_FRIENDS_REQUEST_SENT_TOAST'))
        return true
      }
    } catch {
      // The shared request handler displays the failure toast.
    }

    return false
  }

  async function acceptRequest(requestId: string) {
    try {
      if (await friends.acceptFriendRequest(requestId)) {
        onToast(getTexts('GAME_FRIENDS_REQUEST_ACCEPTED_TOAST'))
      }
    } catch {
      // The shared request handler displays the failure toast.
    }
  }

  async function rejectRequest(requestId: string) {
    try {
      if (await friends.rejectFriendRequest(requestId)) {
        onToast(getTexts('GAME_FRIENDS_REQUEST_REJECTED_TOAST'))
      }
    } catch {
      // The shared request handler displays the failure toast.
    }
  }

  async function cancelRequest(requestId: string) {
    try {
      if (await friends.cancelFriendRequest(requestId)) {
        onToast(getTexts('GAME_FRIENDS_REQUEST_REMOVED_TOAST'))
      }
    } catch {
      // The shared request handler displays the failure toast.
    }
  }

  return (
    <div
      className="player-profile-friends game-screen-tab-panel"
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
