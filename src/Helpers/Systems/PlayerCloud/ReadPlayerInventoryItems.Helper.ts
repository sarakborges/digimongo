import type { PlayerInventoryItem } from '@/Types/Index'

import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

export function readPlayerInventoryItems(
  value: unknown
): PlayerInventoryItem[] {
  if (!isRecord(value) || !Array.isArray(value.items)) {
    throw new Error('The player inventory response is invalid.')
  }

  return value.items.map((item) => {
    if (
      !isRecord(item) ||
      typeof item.itemId !== 'string' ||
      !item.itemId.trim() ||
      typeof item.quantity !== 'number' ||
      !Number.isSafeInteger(item.quantity) ||
      item.quantity <= 0
    ) {
      throw new Error('The player inventory contains an invalid item.')
    }

    return { itemId: item.itemId, quantity: item.quantity }
  })
}
