import type { PlayerInventoryItem } from '../../../Types'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function mergePlayerInventoryRewards(
  inventory: PlayerInventoryItem[],
  rewards: unknown
): PlayerInventoryItem[] {
  if (!isRecord(rewards) || !Array.isArray(rewards.items)) return inventory

  const quantities = new Map(
    inventory.map((item) => [item.itemId, item.quantity])
  )
  let hasUpdates = false

  rewards.items.forEach((reward) => {
    if (
      !isRecord(reward) ||
      typeof reward.itemId !== 'string' ||
      !reward.itemId.trim() ||
      typeof reward.totalQuantity !== 'number' ||
      !Number.isSafeInteger(reward.totalQuantity) ||
      reward.totalQuantity < 0
    ) {
      return
    }

    if (reward.totalQuantity === 0) {
      quantities.delete(reward.itemId)
    } else {
      quantities.set(reward.itemId, reward.totalQuantity)
    }

    hasUpdates = true
  })

  return hasUpdates
    ? Array.from(quantities, ([itemId, quantity]) => ({ itemId, quantity }))
    : inventory
}
