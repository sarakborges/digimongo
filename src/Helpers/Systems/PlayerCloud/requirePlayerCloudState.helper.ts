import { getPlayerCloudState } from './getPlayerCloudState.helper'
import type { PlayerCloudState } from './PlayerCloudState.type'

export function requirePlayerCloudState(): PlayerCloudState {
  const state = getPlayerCloudState()

  if (!state) {
    throw new Error('The cloud player session is not ready.')
  }

  return state
}
