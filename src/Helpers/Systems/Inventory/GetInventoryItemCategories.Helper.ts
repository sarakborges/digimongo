import { ITEM_CATALOG, ITEM_CATEGORIES } from '../../../GameData/Items'
import type { PlayerInventoryItem } from '../../../Types'
import { getTexts } from '../../Language'
import type {
  InventoryCategoryGroup,
  InventorySortComparator,
  OwnedCatalogItem
} from './Inventory.Type'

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
        .map((item) => {
          const localizedTexts =
            item.id === 'gift'
              ? {
                  name: getTexts('GAME_INVENTORY_ITEM_GIFT_NAME'),
                  description: getTexts('GAME_INVENTORY_ITEM_GIFT_DESCRIPTION')
                }
              : {}

          return {
            ...item,
            ...localizedTexts,
            quantity: quantities.get(item.id) ?? 0
          }
        })
        .sort(sortItems)

      return {
        category: { ...category, name: getTexts(categoryTextKey) },
        items
      }
    })
    .filter((category) => category.items.length > 0)
}
