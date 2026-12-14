import type { PlayerInventoryItem } from '../../../Types'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function readPlayerInventoryItems(
  value: unknown
): PlayerInventoryItem[] {
  if (!isRecord(value) || !Array.isArray(value.items)) {
    throw new Error('The player inventory response is invalid.')
  }

  return value.items.flatMap((item) => {
    if (
      !isRecord(item) ||
      typeof item.itemId !== 'string' ||
      !item.itemId.trim() ||
      typeof item.quantity !== 'number' ||
      !Number.isSafeInteger(item.quantity) ||
      item.quantity <= 0
    ) {
      return []
    }

    return [{ itemId: item.itemId, quantity: item.quantity }]
  })
}
