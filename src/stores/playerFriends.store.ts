import { create } from 'zustand'

import { runPlayerFriendsStoreAction } from '@/Helpers/Systems/Friends/runPlayerFriendsStoreAction.helper'
import type { PlayerFriendsStoreState } from '@/stores/PlayerFriendsStore.type'

export const usePlayerFriendsStore = create<PlayerFriendsStoreState>(
  (set, get) => ({
    isBusy: false,
    sendFriendRequest: (friendCode) =>
      runPlayerFriendsStoreAction(
        get().isBusy,
        (isBusy) => set({ isBusy }),
        { action: 'send', body: { friendCode } }
      ),
    acceptFriendRequest: (requestId) =>
      runPlayerFriendsStoreAction(
        get().isBusy,
        (isBusy) => set({ isBusy }),
        { action: 'accept', body: { requestId } }
      ),
    rejectFriendRequest: (requestId) =>
      runPlayerFriendsStoreAction(
        get().isBusy,
        (isBusy) => set({ isBusy }),
        { action: 'reject', body: { requestId } }
      ),
    cancelFriendRequest: (requestId) =>
      runPlayerFriendsStoreAction(
        get().isBusy,
        (isBusy) => set({ isBusy }),
        { action: 'cancel', body: { requestId } }
      ),
    removeFriend: (friendshipId) =>
      runPlayerFriendsStoreAction(
        get().isBusy,
        (isBusy) => set({ isBusy }),
        { action: 'remove', body: { friendshipId } }
      )
  })
)
