import type { Coordinates } from '../../Types'
import {
  getPlayerCloudAccessToken,
  getPlayerCloudApiBaseUrl
} from '../Systems/PlayerCloud/playerCloudStore.helper'

export async function recordPlayerWorldPresence(
  position: Coordinates
): Promise<void> {
  const baseUrl = getPlayerCloudApiBaseUrl()
  const token = getPlayerCloudAccessToken()

  if (!baseUrl || !token) {
    throw new Error('A sessão autenticada do jogador não está disponível.')
  }

  const response = await fetch(baseUrl + '/api/access-points/presence', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token
    },
    body: JSON.stringify(position),
    keepalive: true
  })

  if (!response.ok) {
    throw new Error(
      'Player presence update failed (HTTP ' + response.status + ').'
    )
  }
}
