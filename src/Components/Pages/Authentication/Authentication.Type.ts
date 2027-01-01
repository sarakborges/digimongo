import type {
  AuthSession,
  AuthenticationMode
} from '@/Helpers/Authentication/Authenticate.Helper'

export type AuthenticationProps = {
  initialMode?: AuthenticationMode
  onAuthenticated: (session: AuthSession) => void
}
