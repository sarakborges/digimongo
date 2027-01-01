import { getPlayerCloudState } from './GetPlayerCloudState.Helper'
import { normalizePlayerCloudState } from './NormalizePlayerCloudState.Helper'
import { readPlayerInventoryItems } from './ReadPlayerInventoryItems.Helper'
import { setPlayerCloudState } from './SetPlayerCloudState.Helper'

import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

export function applyPlayerCloudRealtimeState(value: unknown): void {
  const currentState = getPlayerCloudState()

  if (!currentState || !isRecord(value) || !isRecord(value.state)) return

  let inventory

  try {
    inventory = readPlayerInventoryItems(value.inventory)
  } catch {
    console.warn('The realtime player inventory update is invalid.')
    return
  }

  const nextState = normalizePlayerCloudState(value.state)

  setPlayerCloudState({
    ...nextState,
    inventory,
    inventoryStatus: 'ready',
    friends: currentState.friends
  })
}
