import type { PlayerCloudState } from './PlayerCloudState.type'
import { getPlayerCloudState } from './getPlayerCloudState.helper'

export function requirePlayerCloudState(): PlayerCloudState {
  const state = getPlayerCloudState()

  if (!state) {
    throw new Error('The cloud player session is not ready.')
  }

  return state
}
