import { useEffect, useState } from 'react'

import type { PlayerInventoryItem } from '../../../Types'
import { getPlayerCloudState, subscribePlayerCloudState } from '../PlayerCloud'

type InventoryStatus = 'loading' | 'ready' | 'error'

type PlayerInventoryState = {
  items: PlayerInventoryItem[]
  status: InventoryStatus
}

function readPlayerInventory(): PlayerInventoryState {
  const state = getPlayerCloudState()

  return {
    items: state?.inventory ?? [],
    status: state?.inventoryStatus ?? 'loading'
  }
}

export function usePlayerInventory() {
  const [inventory, setInventory] = useState(readPlayerInventory)

  useEffect(
    () =>
      subscribePlayerCloudState(() => {
        setInventory(readPlayerInventory())
      }),
    []
  )

  return inventory
}
