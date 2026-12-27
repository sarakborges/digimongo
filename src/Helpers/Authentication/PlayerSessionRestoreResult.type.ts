import type { AuthSession } from './authenticate.helper'

export type PlayerSessionRestoreResult = {
  isAuthenticated: boolean
  shouldClear: boolean
  session?: AuthSession
}
