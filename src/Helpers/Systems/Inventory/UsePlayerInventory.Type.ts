import type { PlayerInventoryItem } from '../../../Types'

export type InventoryStatus = 'loading' | 'ready' | 'error'

export type UsePlayerInventoryState = {
  items: PlayerInventoryItem[]
  status: InventoryStatus
}
