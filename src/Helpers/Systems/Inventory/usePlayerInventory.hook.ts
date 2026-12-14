import { useCallback, useEffect, useState } from 'react'

import type { PlayerInventoryItem } from '../../../Types'
import {
  getPlayerCloudAccessToken,
  getPlayerCloudApiBaseUrl
} from '../PlayerCloud/playerCloudStore.helper'
import { requestPlayerCloud } from '../PlayerCloud/requestPlayerCloud.helper'

type InventoryStatus = 'loading' | 'ready' | 'error'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readInventoryItems(value: unknown): PlayerInventoryItem[] {
  if (!isRecord(value) || !Array.isArray(value.items)) {
    throw new Error('The player inventory response is invalid.')
  }

  return value.items.flatMap((item) => {
    if (
      !isRecord(item) ||
      typeof item.itemId !== 'string' ||
      typeof item.quantity !== 'number' ||
      !Number.isSafeInteger(item.quantity) ||
      item.quantity <= 0
    ) {
      return []
    }

    return [{ itemId: item.itemId, quantity: item.quantity }]
  })
}

export function usePlayerInventory() {
  const [items, setItems] = useState<PlayerInventoryItem[]>([])
  const [status, setStatus] = useState<InventoryStatus>('loading')
  const [requestVersion, setRequestVersion] = useState(0)

  useEffect(() => {
    let isActive = true

    const loadInventory = async () => {
      setStatus('loading')

      try {
        const baseUrl = getPlayerCloudApiBaseUrl()
        const token = getPlayerCloudAccessToken()

        if (!baseUrl || !token) {
          throw new Error('The authenticated player session is unavailable.')
        }

        const response = await requestPlayerCloud({
          baseUrl,
          token,
          path: '/api/players/inventory'
        })

        const inventoryItems = readInventoryItems(response)

        if (isActive) {
          setItems(inventoryItems)
          setStatus('ready')
        }
      } catch (error) {
        console.error('Could not load player inventory.', error)

        if (isActive) {
          setItems([])
          setStatus('error')
        }
      }
    }

    void loadInventory()

    return () => {
      isActive = false
    }
  }, [requestVersion])

  const retry = useCallback(() => {
    setRequestVersion((version) => version + 1)
  }, [])

  return { items, status, retry }
}
