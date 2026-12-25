import type { PlayerInventoryItem } from '../../../Types'
import { usePlayerCloudState } from '../PlayerCloud'

type InventoryStatus = 'loading' | 'ready' | 'error'

type PlayerInventoryState = {
  items: PlayerInventoryItem[]
  status: InventoryStatus
}

export function usePlayerInventory(): PlayerInventoryState {
  const { data: cloudState } = usePlayerCloudState()

  return {
    items: cloudState?.inventory ?? [],
    status: cloudState?.inventoryStatus ?? 'loading'
  }
}
