import { useMemo, useState } from 'react'

import type { PlayerInventoryItem } from '../../../Types'
import { usePersistentDisplayFormat } from '../DisplayPreferences/usePersistentDisplayFormat.hook'
import { getNextSortDirection } from '../Sorting'
import type {
  InventoryScreenTab,
  InventorySortDirection,
  InventorySortMethod
} from './Inventory.type'
import { getInventoryItemCategories } from './getInventoryItemCategories.helper'
import { getInventoryResourceCategories } from './getInventoryResourceCategories.helper'
import { getInventorySortComparator } from './getInventorySortComparator.helper'

export function useInventoryScreen(
  inventory: PlayerInventoryItem[],
  availableGifts: number,
  digitalEnergy: number,
  codeFragments: number,
  speciesCodes: Record<string, number>,
  fieldCodes: Record<string, number>,
  attributeCodes: Record<string, number>
) {
  const [activeTab, setActiveTab] = useState<InventoryScreenTab>('items')
  const [displayFormat, setDisplayFormat] = usePersistentDisplayFormat(
    'digimongo.items.display-format'
  )
  const [sortMethod, setSortMethod] = useState<InventorySortMethod>('name')
  const [sortDirection, setSortDirection] =
    useState<InventorySortDirection>('ascending')

  const { itemCategories, resourceCategories } = useMemo(() => {
    const sortItems = getInventorySortComparator(sortMethod, sortDirection)

    return {
      itemCategories: getInventoryItemCategories(
        inventory,
        availableGifts,
        sortItems
      ),
      resourceCategories: getInventoryResourceCategories(
        digitalEnergy,
        codeFragments,
        speciesCodes,
        fieldCodes,
        attributeCodes,
        sortItems
      )
    }
  }, [
    availableGifts,
    codeFragments,
    digitalEnergy,
    inventory,
    fieldCodes,
    attributeCodes,
    sortDirection,
    sortMethod,
    speciesCodes
  ])

  function handleSortChange(method: InventorySortMethod) {
    setSortDirection((current) =>
      getNextSortDirection(sortMethod, current, method)
    )
    setSortMethod(method)
  }

  return {
    activeTab,
    setActiveTab,
    itemCategories,
    resourceCategories,
    displayFormat,
    setDisplayFormat,
    sortMethod,
    sortDirection,
    handleSortChange
  }
}
