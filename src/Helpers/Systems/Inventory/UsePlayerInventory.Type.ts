import type { PlayerInventoryItem } from '@/Types/Index'

export type InventoryStatus = 'loading' | 'ready' | 'error'

export type UsePlayerInventoryState = {
  items: PlayerInventoryItem[]
  status: InventoryStatus
}
