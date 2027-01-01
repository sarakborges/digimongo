import type {
  InventoryCategoryGroup,
  InventorySortComparator,
  OwnedCatalogItem
} from './Inventory.Type'
import { ITEM_CATALOG, ITEM_CATEGORIES } from '@/GameData/Items/Index'

import type { PlayerInventoryItem } from '@/Types/Index'

import { getTexts } from '@/Helpers/Language/Index'

const inventoryCategoryTextKeys: Partial<
  Record<string, Parameters<typeof getTexts>[0]>
> = {
  gifts: 'GAME_INVENTORY_CATEGORY_GIFTS'
}

export function getInventoryItemCategories(
  inventory: PlayerInventoryItem[],
  availableGifts: number,
  sortItems: InventorySortComparator
): InventoryCategoryGroup[] {
  const quantities = new Map<string, number>(
    inventory
      .filter((item) => item.itemId !== 'gift')
      .map((item) => [item.itemId, item.quantity] as const)
  )
  if (availableGifts > 0) quantities.set('gift', availableGifts)

  return ITEM_CATEGORIES.filter((category) => category.enabled !== false)
    .sort((first, second) => (first.sortOrder ?? 0) - (second.sortOrder ?? 0))
    .map((category) => {
      const categoryTextKey = inventoryCategoryTextKeys[category.id]
      if (!categoryTextKey) {
        throw new Error(
          'Missing inventory category localization: ' + category.id
        )
      }

      const items: OwnedCatalogItem[] = ITEM_CATALOG.filter(
        (item) =>
          item.enabled !== false &&
          item.categoryId === category.id &&
          (quantities.get(item.id) ?? 0) > 0
      )
        .map((item) => ({
          ...item,
          name:
            item.id === 'gift'
              ? getTexts('GAME_INVENTORY_ITEM_GIFT_NAME')
              : item.name,
          description:
            item.id === 'gift'
              ? getTexts('GAME_INVENTORY_ITEM_GIFT_DESCRIPTION')
              : item.description,
          quantity: quantities.get(item.id) ?? 0
        }))
        .sort(sortItems)

      return {
        category: { ...category, name: getTexts(categoryTextKey) },
        items
      }
    })
    .filter((category) => category.items.length > 0)
}
