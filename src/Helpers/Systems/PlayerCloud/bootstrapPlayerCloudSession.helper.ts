import type { Coordinates, WorldSnapshot } from '../../../Types'
import { isRecord } from '../../Validation/isRecord.helper'
import { parseWorldSnapshot } from '../WorldRealtime/parseWorldSnapshot.helper'
import { clearLegacyPlayerStorage } from './clearLegacyPlayerStorage.helper'
import { getPlayerCloudAccessToken } from './getPlayerCloudAccessToken.helper'
import { getPlayerCloudApiBaseUrl } from './getPlayerCloudApiBaseUrl.helper'
import { handlePlayerCloudOnline } from './handlePlayerCloudOnline.helper'
import { normalizePlayerCloudState } from './NormalizePlayerCloudState.Helper'
import { normalizePlayerFriendsState } from './normalizePlayerFriendsState.helper'
import { playerCloudSessionState } from './playerCloudSession.state'
import { readPlayerInventoryItems } from './readPlayerInventoryItems.helper'
import { requestPlayerCloud } from './requestPlayerCloud.helper'
import { setPlayerCloudState } from './setPlayerCloudState.helper'

export async function bootstrapPlayerCloudSession(
  position: Coordinates
): Promise<WorldSnapshot> {
  if (typeof window === 'undefined') {
    throw new Error('A browser is required to initialize the player session.')
  }

  const sessionVersion = playerCloudSessionState.sessionVersion
  const baseUrl = getPlayerCloudApiBaseUrl()
  const token = getPlayerCloudAccessToken()

  if (!baseUrl || !token) {
    throw new Error('A sessão autenticada do jogador não foi encontrada.')
  }

  const response = await requestPlayerCloud({
    baseUrl,
    token,
    path: '/api/players/bootstrap',
    method: 'POST',
    body: {
      latitude: position.latitude,
      longitude: position.longitude
    }
  })

  if (!isRecord(response)) {
    throw new Error('The player bootstrap response is invalid.')
  }

  const nextState = normalizePlayerCloudState(response)
  const inventory = readPlayerInventoryItems(response.inventory)
  const friends = normalizePlayerFriendsState(response.friends)
  const worldSnapshot = parseWorldSnapshot(response.world)

  if (!worldSnapshot) {
    throw new Error('The player bootstrap response is incomplete.')
  }

  if (sessionVersion !== playerCloudSessionState.sessionVersion) {
    return worldSnapshot
  }

  setPlayerCloudState({
    ...nextState,
    inventory,
    inventoryStatus: response.inventoryStatus === 'error' ? 'error' : 'ready',
    friends
  })
  playerCloudSessionState.initialWorldSnapshot = worldSnapshot

  try {
    clearLegacyPlayerStorage()
  } catch (error) {
    console.error('Could not clear legacy player data.', error)
  }

  window.addEventListener('online', handlePlayerCloudOnline)

  return worldSnapshot
}
