import { create } from 'zustand'

import type { PlayerFriendSortMethod } from '@/Types'

import type { PlayerProfileScreenStoreState } from '@/stores/PlayerProfileScreenStore.type'

const initialState = {
  selectedFriendId: null as string | null,
  friendSortMethod: 'name' as PlayerFriendSortMethod,
  friendSortDirection: 'ascending' as const,
  friendSortControlVisible: false
}

export const usePlayerProfileScreenStore =
  create<PlayerProfileScreenStoreState>((set) => ({
    ...initialState,
    selectFriend: (friendId) =>
      set((state) => ({
        selectedFriendId: friendId,
        friendSortControlVisible: friendId
          ? false
          : state.friendSortControlVisible
      })),
    sortFriendsBy: (method) =>
      set((state) => ({
        friendSortMethod: method,
        friendSortDirection:
          state.friendSortMethod !== method
            ? 'ascending'
            : state.friendSortDirection === 'ascending'
              ? 'descending'
              : 'ascending'
      })),
    setFriendSortControlVisible: (visible) =>
      set({ friendSortControlVisible: visible }),
    reset: () => set(initialState)
  }))
