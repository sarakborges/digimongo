import type { PlayerCloudActionResponse } from './IsPlayerCloudActionResponse.Helper'
import { isPlayerCloudActionResponse } from './IsPlayerCloudActionResponse.Helper'
import { mergePlayerInventoryRewards } from './MergePlayerInventoryRewards.Helper'
import { normalizePlayerCloudState } from './NormalizePlayerCloudState.Helper'
import { readPlayerInventoryItems } from './ReadPlayerInventoryItems.Helper'
import { requestPlayerCloudAction } from './RequestPlayerCloudAction.Helper'
import { requirePlayerCloudState } from './RequirePlayerCloudState.Helper'
import { setPlayerCloudState } from './SetPlayerCloudState.Helper'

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
