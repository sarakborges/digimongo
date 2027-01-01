import { requestPlayerCloudAction } from './RequestPlayerCloudAction.Helper'
import { requirePlayerCloudState } from './RequirePlayerCloudState.Helper'
import { setPlayerCloudState } from './SetPlayerCloudState.Helper'

import type { CaptureActionResult } from '@/Helpers/Systems/Capture/IsCaptureActionResult.Helper'
import { isCaptureActionResult } from '@/Helpers/Systems/Capture/IsCaptureActionResult.Helper'

export async function performPlayerCaptureAction(
  spawnId: string,
  noErrors: boolean
): Promise<CaptureActionResult> {
  const result = await requestPlayerCloudAction('/api/players/captures', {
    spawnId,
    noErrors
  })

  if (!isCaptureActionResult(result)) {
    throw new Error('O servidor retornou uma resposta de captura inválida.')
  }

  const currentState = requirePlayerCloudState()
  const encounters = { ...currentState.spawnState.encounters }
  const localSpawnExpiry = encounters[spawnId]?.expiresAt
  delete encounters[spawnId]

  const dismissed = { ...currentState.spawnState.dismissed }
  const spawnExpiresAt = result.spawnExpiresAt || localSpawnExpiry

  if (spawnExpiresAt) {
    dismissed[spawnId] = spawnExpiresAt
  }

  setPlayerCloudState({
    ...currentState,
    profile: result.profile,
    collection: [
      ...currentState.collection.filter(
        (digimon) => digimon.id !== result.digimon.id
      ),
      result.digimon
    ],
    spawnState: { encounters, dismissed }
  })

  return result
}
