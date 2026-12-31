import type { Coordinates, WorldSnapshot } from '../../../Types'
import { bootstrapPlayerCloudSession } from './bootstrapPlayerCloudSession.helper'
import { getPlayerCloudState } from './getPlayerCloudState.helper'
import { playerCloudSessionState } from './playerCloudSession.state'

export async function initializePlayerCloudSession(
  position: Coordinates
): Promise<WorldSnapshot> {
  if (getPlayerCloudState() && playerCloudSessionState.initialWorldSnapshot) {
    return playerCloudSessionState.initialWorldSnapshot
  }

  if (playerCloudSessionState.initializationPromise) {
    return playerCloudSessionState.initializationPromise
  }

  const initialization = bootstrapPlayerCloudSession(position)
  playerCloudSessionState.initializationPromise = initialization

  try {
    return await initialization
  } finally {
    if (playerCloudSessionState.initializationPromise === initialization) {
      playerCloudSessionState.initializationPromise = null
    }
  }
}
