import type { PendingPlayerCloudPatch } from './PlayerCloudPersistence.type'
import { getPlayerCloudAccessToken } from './getPlayerCloudAccessToken.helper'
import { getPlayerCloudApiBaseUrl } from './getPlayerCloudApiBaseUrl.helper'
import { requestPlayerCloud } from './requestPlayerCloud.helper'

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
