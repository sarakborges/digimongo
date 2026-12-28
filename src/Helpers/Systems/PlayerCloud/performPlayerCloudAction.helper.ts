import type { PlayerCloudActionResponse } from './isPlayerCloudActionResponse.helper'
import { isPlayerCloudActionResponse } from './isPlayerCloudActionResponse.helper'
import { mergePlayerInventoryRewards } from './mergePlayerInventoryRewards.helper'
import { normalizePlayerCloudState } from './normalizePlayerCloudState.helper'
import { requestPlayerCloudAction } from './requestPlayerCloudAction.helper'
import { requirePlayerCloudState } from './requirePlayerCloudState.helper'
import { readPlayerInventoryItems } from './readPlayerInventoryItems.helper'
import { setPlayerCloudState } from './setPlayerCloudState.helper'

export async function performPlayerCloudAction(
  path: string,
  body: Record<string, string | number | boolean>,
  idempotencyKey?: string
): Promise<PlayerCloudActionResponse> {
  const result = await requestPlayerCloudAction(path, body, idempotencyKey)

  if (!isPlayerCloudActionResponse(result)) {
    throw new Error('O servidor retornou um estado de jogador inválido.')
  }

  const currentState = requirePlayerCloudState()
  const currentInventory = currentState.inventory
  const currentFriends = currentState.friends
  const updatedInventory =
    result.inventory !== undefined
      ? readPlayerInventoryItems(result.inventory)
      : mergePlayerInventoryRewards(currentInventory, result.rewards)
  const updatedState = normalizePlayerCloudState(result.state)
  setPlayerCloudState({
    ...updatedState,
    friends: updatedState.friends ?? currentFriends,
    inventory: updatedInventory,
    inventoryStatus:
      updatedInventory === currentInventory
        ? currentState.inventoryStatus
        : 'ready'
  })

  return result
}
