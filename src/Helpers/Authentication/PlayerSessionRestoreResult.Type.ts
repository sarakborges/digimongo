import type { AuthSession } from './Authenticate.Helper'

export type PlayerSessionRestoreResult = {
  isAuthenticated: boolean
  shouldClear: boolean
  session?: AuthSession
}
