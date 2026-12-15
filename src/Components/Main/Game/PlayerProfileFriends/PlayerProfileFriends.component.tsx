import type { PlayerFriendsTab } from '../../../../Types'

import { getTexts } from '../../../../Helpers/Language'
import { usePlayerFriends } from '../../../../Helpers/Systems/Friends'

import { PlayerFriendAdd } from '../PlayerFriendAdd'
import { PlayerFriendRequests } from '../PlayerFriendRequests'
import { PlayerFriendsList } from '../PlayerFriendsList'
import { PlayerProfileFriendsCarousel } from '../PlayerProfileFriendsCarousel'

import './PlayerProfileFriends.style.css'

export type { PlayerFriendsTab } from '../../../../Types'

type PlayerProfileFriendsProps = {
  activeTab: PlayerFriendsTab
  onTabChange: (tab: PlayerFriendsTab) => void
  onToast: (message: string) => void
}

export function PlayerProfileFriends({
  activeTab,
  onTabChange,
  onToast
}: PlayerProfileFriendsProps) {
  const friends = usePlayerFriends()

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
    <PlayerProfileFriendsCarousel
      activeTab={activeTab}
      onChange={onTabChange}
      content={{
        list: <PlayerFriendsList friends={friends.friends?.friends ?? []} />,
        requests: (
          <PlayerFriendRequests
            sent={friends.friends?.sentRequests ?? []}
            received={friends.friends?.receivedRequests ?? []}
            disabled={friends.isBusy}
            onAccept={acceptRequest}
            onReject={rejectRequest}
            onCancel={cancelRequest}
          />
        ),
        add: (
          <PlayerFriendAdd
            friendCode={friends.friends?.friendCode ?? ''}
            disabled={friends.isBusy}
            onAdd={addFriend}
          />
        )
      }}
    />
  )
}
