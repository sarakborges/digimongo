import type { PlayerInventoryItem } from '../../../Types'
import { usePlayerCloudState } from '../PlayerCloud'

type InventoryStatus = 'loading' | 'ready' | 'error'

type PlayerInventoryState = {
  items: PlayerInventoryItem[]
  status: InventoryStatus
}

export function usePlayerInventory(): PlayerInventoryState {
  const { data: inventoryState } = usePlayerCloudState((state) => ({
    items: state.inventory,
    status: state.inventoryStatus
  }))

  return {
    items: inventoryState?.items ?? [],
    status: inventoryState?.status ?? 'loading'
  }
}
