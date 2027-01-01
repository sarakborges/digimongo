import { getPlayerCloudAccessToken } from './GetPlayerCloudAccessToken.Helper'
import { getPlayerCloudApiBaseUrl } from './GetPlayerCloudApiBaseUrl.Helper'
import { getPlayerCloudState } from './GetPlayerCloudState.Helper'
import { hasPlayerCloudPendingChanges } from './HasPlayerCloudPendingChanges.Helper'
import { playerCloudSessionState } from './PlayerCloudSession.State'
import { requestPlayerCloud } from './RequestPlayerCloud.Helper'
import { waitForPlayerCloudSave } from './WaitForPlayerCloudSave.Helper'

import { getTexts } from '@/Helpers/Language/Index'

export async function requestPlayerCloudAction(
  path: string,
  body: Record<string, string | number | boolean>,
  idempotencyKey?: string
): Promise<unknown> {
  if (!getPlayerCloudState()) {
    throw new Error('The cloud player session is not ready.')
  }

  const sessionVersion = playerCloudSessionState.sessionVersion

  await waitForPlayerCloudSave()

  if (
    sessionVersion !== playerCloudSessionState.sessionVersion ||
    !getPlayerCloudState()
  ) {
    throw new Error('The player session changed while the action was running.')
  }

  if (hasPlayerCloudPendingChanges()) {
    throw new Error(getTexts('GAME_PLAYER_SYNC_PENDING_ERROR'))
  }

  const baseUrl = getPlayerCloudApiBaseUrl()
  const token = getPlayerCloudAccessToken()

  if (!baseUrl || !token) {
    throw new Error('Não foi possível conectar ao servidor do jogador.')
  }

  const result = await requestPlayerCloud({
    baseUrl,
    token,
    path,
    method: 'POST',
    body,
    idempotencyKey
  })

  if (
    sessionVersion !== playerCloudSessionState.sessionVersion ||
    !getPlayerCloudState()
  ) {
    throw new Error('The player session changed while the action was running.')
  }

  return result
}
