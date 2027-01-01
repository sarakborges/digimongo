import { isRecord } from '@/Helpers/Validation/isRecord.helper'
import { getPlayerCloudState } from './GetPlayerCloudState.Helper'
import { normalizePlayerCloudState } from './NormalizePlayerCloudState.Helper'
import { readPlayerInventoryItems } from './readPlayerInventoryItems.helper'
import { setPlayerCloudState } from './setPlayerCloudState.helper'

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
