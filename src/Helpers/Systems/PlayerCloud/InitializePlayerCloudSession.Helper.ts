import { bootstrapPlayerCloudSession } from './BootstrapPlayerCloudSession.Helper'
import { getPlayerCloudState } from './GetPlayerCloudState.Helper'
import { playerCloudSessionState } from './PlayerCloudSession.State'

import type { Coordinates, WorldSnapshot } from '@/Types/Index'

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
