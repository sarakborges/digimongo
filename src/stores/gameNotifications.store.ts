import { create } from 'zustand'

import { getGameNotificationToastMessages } from '@/Helpers/Systems/Notifications/GetGameNotificationToastMessages.Helper'
import type { GameNotificationsStoreState } from '@/stores/GameNotificationsStore.type'

const initialState = {
  gameToasts: [],
  levelUpLevel: null,
  nextToastId: 0
}

export const useGameNotificationsStore =
  create<GameNotificationsStoreState>((set, get) => ({
    ...initialState,
    enqueueGameToast: (message) =>
      set((state) => {
        const id = state.nextToastId + 1

        return {
          nextToastId: id,
          gameToasts: [...state.gameToasts, { id, message }]
        }
      }),
    dismissGameToast: (toastId) =>
      set((state) => ({
        gameToasts: state.gameToasts.filter(({ id }) => id !== toastId)
      })),
    setLevelUpLevel: (levelUpLevel) => set({ levelUpLevel }),
    dismissLevelUp: () => set({ levelUpLevel: null }),
    notifyGameEvent: (notification) => {
      getGameNotificationToastMessages(notification).forEach(
        get().enqueueGameToast
      )
    },
    reset: () => set(initialState)
  }))
