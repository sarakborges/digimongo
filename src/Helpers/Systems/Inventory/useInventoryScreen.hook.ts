import { useMemo, useState } from 'react'

import { usePersistentDisplayFormat } from '../DisplayPreferences/usePersistentDisplayFormat.hook'

import { ITEM_CATALOG, ITEM_CATEGORIES } from '../../../GameData/Items'
import type { CatalogItem, ItemCategory } from '../../../Types'
import { getTextLocale } from '../../Language'

type OwnedItem = CatalogItem & { quantity: number }
type OwnedCategory = { category: ItemCategory; items: OwnedItem[] }
type InventorySortMethod = 'name' | 'quantity'
type SortDirection = 'ascending' | 'descending'

export function useInventoryScreen(
  inventory: { itemId: string; quantity: number }[]
) {
  const [displayFormat, setDisplayFormat] = usePersistentDisplayFormat(
    'digimongo.items.display-format'
  )
  const [sortMethod, setSortMethod] = useState<InventorySortMethod>('name')
  const [sortDirection, setSortDirection] =
    useState<SortDirection>('ascending')

  const categories = useMemo<OwnedCategory[]>(() => {
    const quantities = new Map(
      inventory.map((item) => [item.itemId, item.quantity])
    )

    return ITEM_CATEGORIES.filter((category) => category.enabled !== false)
      .sort((first, second) => (first.sortOrder ?? 0) - (second.sortOrder ?? 0))
      .map((category) => {
        const items = ITEM_CATALOG.filter(
          (item) =>
            item.enabled !== false &&
            item.categoryId === category.id &&
            (quantities.get(item.id) ?? 0) > 0
        )
          .map((item) => ({
            ...item,
            quantity: quantities.get(item.id) ?? 0
          }))
          .sort((first, second) => {
            const comparison =
              sortMethod === 'quantity'
                ? first.quantity - second.quantity
                : first.name.localeCompare(second.name, getTextLocale(), {
                    numeric: true,
                    sensitivity: 'base'
                  })

            return sortDirection === 'ascending' ? comparison : -comparison
          })

        return { category, items }
      })
      .filter((category) => category.items.length > 0)
  }, [inventory, sortDirection, sortMethod])

  function handleSortChange(value: string) {
    const nextMethod = value as InventorySortMethod
    if (nextMethod === sortMethod) {
      setSortDirection((current) =>
        current === 'ascending' ? 'descending' : 'ascending'
      )
      return
    }

    setSortMethod(nextMethod)
    setSortDirection('ascending')
  }

  return {
    categories,
    displayFormat,
    setDisplayFormat,
    sortMethod,
    sortDirection,
    handleSortChange
  }
}
