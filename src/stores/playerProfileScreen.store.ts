import { create } from 'zustand'

import type { PlayerFriend, PlayerFriendSortMethod } from '@/Types'

import type { PlayerProfileScreenStoreState } from '@/stores/PlayerProfileScreenStore.type'

const initialState = {
  selectedFriend: null as PlayerFriend | null,
  friendSortMethod: 'name' as PlayerFriendSortMethod,
  friendSortDirection: 'ascending' as const,
  friendSortControlVisible: false
}

export const usePlayerProfileScreenStore =
  create<PlayerProfileScreenStoreState>((set) => ({
    ...initialState,
    selectFriend: (friend) =>
      set((state) => ({
        selectedFriend: friend,
        friendSortControlVisible: friend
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
