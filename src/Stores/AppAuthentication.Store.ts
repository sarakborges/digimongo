import type { AppAuthenticationStoreState } from './AppAuthenticationStore.Type'
import { create } from 'zustand'

import type {
  AuthSession,
  AuthenticationMode
} from '@/Helpers/Authentication/Authenticate.Helper'
import { persistPlayerSession } from '@/Helpers/Authentication/PersistPlayerSession.Helper'
import { PLAYER_CLOUD_SESSION_EXPIRES_AT_STORAGE_KEY } from '@/Helpers/Systems/PlayerCloud/PlayerCloud.Constants'
import {
  PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY,
  PLAYER_CLOUD_TOKEN_STORAGE_KEY,
  clearLegacyPlayerStorage,
  resetPlayerCloudSession
} from '@/Helpers/Systems/PlayerCloud/PlayerCloudStore.Helper'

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
      window.localStorage.removeItem(
        PLAYER_CLOUD_SESSION_EXPIRES_AT_STORAGE_KEY
      )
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
