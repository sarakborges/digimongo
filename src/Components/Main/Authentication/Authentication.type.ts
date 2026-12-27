import type {
  AuthSession,
  AuthenticationMode
} from '../../../Helpers/Authentication/authenticate.helper'

export type AuthenticationProps = {
  initialMode?: AuthenticationMode
  onAuthenticated: (session: AuthSession) => void
}
