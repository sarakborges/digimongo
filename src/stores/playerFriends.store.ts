import { create } from 'zustand'

import type { PlayerFriendsStoreState } from './PlayerFriendsStore.type'
import { runPlayerFriendsStoreAction } from '@/Helpers/Systems/Friends/runPlayerFriendsStoreAction.helper'

export const usePlayerFriendsStore = create<PlayerFriendsStoreState>(
  (set, get) => ({
    isBusy: false,
    notifyGameEvent: () => undefined,
    setNotifyGameEvent: (notifyGameEvent) => set({ notifyGameEvent }),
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
