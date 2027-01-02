import type { UsePlayerInventoryState } from './UsePlayerInventory.Type'

import { usePlayerCloudState } from '@/Helpers/Systems/PlayerCloud/Index'

export function usePlayerInventory(): UsePlayerInventoryState {
  const { data: items } = usePlayerCloudState((state) => state.inventory)

  return { items: items ?? [] }
}
