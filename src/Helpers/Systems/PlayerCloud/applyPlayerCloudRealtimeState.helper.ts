import { isRecord } from '../../Validation/isRecord.helper'
import { normalizePlayerCloudState } from './normalizePlayerCloudState.helper'
import { readPlayerInventoryItems } from './readPlayerInventoryItems.helper'
import { getPlayerCloudState } from './getPlayerCloudState.helper'
import { setPlayerCloudState } from './setPlayerCloudState.helper'

export function applyPlayerCloudRealtimeState(value: unknown): void {
  const currentState = getPlayerCloudState()

  if (!currentState || !isRecord(value) || !isRecord(value.state)) return

  try {
    const nextState = normalizePlayerCloudState({ state: value.state })
    const inventory = readPlayerInventoryItems(value.inventory)

    setPlayerCloudState({
      ...currentState,
      profile: nextState.profile,
      collection: nextState.collection,
      digitamas: nextState.digitamas,
      inventory,
      inventoryStatus: 'ready',
      spawnState: nextState.spawnState
    })
  } catch (error) {
    console.warn('Could not apply the player realtime state update.', error)
  }
}
