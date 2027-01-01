import { getPlayerCloudState } from './GetPlayerCloudState.Helper'
import type { PlayerCloudState } from './PlayerCloudState.Type'

export function requirePlayerCloudState(): PlayerCloudState {
  const state = getPlayerCloudState()

  if (!state) {
    throw new Error('The cloud player session is not ready.')
  }

  return state
}
