import { create } from 'zustand'

import type {
  AuthSession,
  AuthenticationMode
} from '@/Helpers/Authentication/authenticate.helper'
import { persistPlayerSession } from '@/Helpers/Authentication/persistPlayerSession.helper'
import { PLAYER_CLOUD_SESSION_EXPIRES_AT_STORAGE_KEY } from '@/Helpers/Systems/PlayerCloud/PlayerCloud.constants'
import {
  PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY,
  PLAYER_CLOUD_TOKEN_STORAGE_KEY,
  clearLegacyPlayerStorage,
  resetPlayerCloudSession
} from '@/Helpers/Systems/PlayerCloud/playerCloudStore.helper'
import type { AppAuthenticationStoreState } from '@/stores/AppAuthenticationStore.Type'

const initialState = {
  isAuthenticated: false,
  isCheckingSession: true,
  isAuthenticationVisible: false,
  initialAuthenticationMode: 'login' as AuthenticationMode
}

export const useAppAuthenticationStore = create<AppAuthenticationStoreState>(
  (set) => ({
    ...initialState,
    beginAuthentication: (mode) =>
      set({
        initialAuthenticationMode: mode,
        isAuthenticationVisible: true
      }),
    storeSession: (session: AuthSession) => {
      clearLegacyPlayerStorage()
      persistPlayerSession(session)
      set({
        isAuthenticationVisible: false,
        isAuthenticated: true
      })
    },
    clearSession: () => {
      resetPlayerCloudSession()
      window.localStorage.removeItem(PLAYER_CLOUD_TOKEN_STORAGE_KEY)
      window.localStorage.removeItem(PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY)
      window.localStorage.removeItem(PLAYER_CLOUD_SESSION_EXPIRES_AT_STORAGE_KEY)
      set({
        initialAuthenticationMode: 'login',
        isAuthenticationVisible: false,
        isAuthenticated: false
      })
    },
    setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
    finishSessionCheck: () => set({ isCheckingSession: false })
  })
)
