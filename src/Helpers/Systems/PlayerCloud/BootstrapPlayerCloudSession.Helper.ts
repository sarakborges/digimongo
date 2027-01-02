import { clearLegacyPlayerStorage } from './ClearLegacyPlayerStorage.Helper'
import { getPlayerCloudAccessToken } from './GetPlayerCloudAccessToken.Helper'
import { getPlayerCloudApiBaseUrl } from './GetPlayerCloudApiBaseUrl.Helper'
import { handlePlayerCloudOnline } from './HandlePlayerCloudOnline.Helper'
import { normalizePlayerCloudState } from './NormalizePlayerCloudState.Helper'
import { normalizePlayerFriendsState } from './NormalizePlayerFriendsState.Helper'
import { playerCloudSessionState } from './PlayerCloudSession.State'
import { readPlayerInventoryItems } from './ReadPlayerInventoryItems.Helper'
import { requestPlayerCloud } from './RequestPlayerCloud.Helper'
import { setPlayerCloudState } from './SetPlayerCloudState.Helper'

import type { Coordinates, WorldSnapshot } from '@/Types/Index'

import { parseWorldSnapshot } from '@/Helpers/Systems/WorldRealtime/ParseWorldSnapshot.Helper'
import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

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

  if (
    !isRecord(response) ||
    !isRecord(response.state) ||
    !isRecord(response.world)
  ) {
    throw new Error('The player bootstrap response is incomplete.')
  }

  const nextState = normalizePlayerCloudState(response)
  const inventory = readPlayerInventoryItems(response.inventory)
  const friends = normalizePlayerFriendsState(response.friends)
  const worldSnapshot = parseWorldSnapshot(response.world)

  if (!friends) {
    throw new Error('The player bootstrap friends data is incomplete.')
  }

  if (
    !worldSnapshot ||
    !Array.isArray(response.world.spawns) ||
    worldSnapshot.spawns.length !== response.world.spawns.length
  ) {
    throw new Error('The player bootstrap world data is incomplete.')
  }

  if (sessionVersion !== playerCloudSessionState.sessionVersion) {
    return worldSnapshot
  }

  setPlayerCloudState({
    ...nextState,
    inventory,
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
