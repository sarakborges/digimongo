import type { UsePlayerInventoryState } from './UsePlayerInventory.Type'

import { usePlayerCloudState } from '@/Helpers/Systems/PlayerCloud/Index'

export function usePlayerInventory(): UsePlayerInventoryState {
  const { data: inventoryState } = usePlayerCloudState((state) => ({
    items: state.inventory,
    status: state.inventoryStatus
  }))

  return {
    items: inventoryState?.items ?? [],
    status: inventoryState?.status ?? 'loading'
  }
}
