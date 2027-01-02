import type {
  AuthSession,
  AuthenticationMode
} from '@/Helpers/Authentication/Authenticate.Helper'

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
