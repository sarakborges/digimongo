import type {
  AuthSession,
  AuthenticationMode
} from '@/Helpers/Authentication/authenticate.helper'

export type AppAuthenticationStoreState = {
  isAuthenticated: boolean
  isCheckingSession: boolean
  isAuthenticationVisible: boolean
  initialAuthenticationMode: AuthenticationMode
  beginAuthentication: (mode: AuthenticationMode) => void
  storeSession: (session: AuthSession) => void
  clearSession: () => void
  setIsAuthenticated: (isAuthenticated: boolean) => void
  finishSessionCheck: () => void
}
