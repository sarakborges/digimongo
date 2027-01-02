import type {
  InventorySortDirection,
  InventorySortMethod,
  OwnedCatalogItem
} from './Inventory.Type'

import { getTextLocale } from '@/Helpers/Language/Index'

export function getInventorySortComparator(
  method: InventorySortMethod,
  direction: InventorySortDirection
) {
  return (first: OwnedCatalogItem, second: OwnedCatalogItem) => {
    const comparison =
      method === 'quantity'
        ? first.quantity - second.quantity
        : first.name.localeCompare(second.name, getTextLocale(), {
            numeric: true,
            sensitivity: 'base'
          })

    return direction === 'ascending' ? comparison : -comparison
  }
}
