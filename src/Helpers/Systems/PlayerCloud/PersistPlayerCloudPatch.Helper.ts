import { getPlayerCloudAccessToken } from './GetPlayerCloudAccessToken.Helper'
import { getPlayerCloudApiBaseUrl } from './GetPlayerCloudApiBaseUrl.Helper'
import type { PendingPlayerCloudPatch } from './PlayerCloudPersistence.Type'
import { requestPlayerCloud } from './RequestPlayerCloud.Helper'

export async function persistPlayerCloudPatch(
  patch: PendingPlayerCloudPatch
): Promise<void> {
  const baseUrl = getPlayerCloudApiBaseUrl()
  const token = getPlayerCloudAccessToken()

  if (!baseUrl || !token) {
    throw new Error('Não foi possível conectar ao servidor do jogador.')
  }

  await requestPlayerCloud({
    baseUrl,
    token,
    path: '/api/players/profile',
    method: 'PATCH',
    body: patch
  })
}
