import { useMemo, useState } from 'react'

import { getInventoryItemCategories } from './GetInventoryItemCategories.Helper'
import { getInventoryResourceCategories } from './GetInventoryResourceCategories.Helper'
import { getInventorySortComparator } from './GetInventorySortComparator.Helper'
import type {
  InventoryScreenTab,
  InventorySortDirection,
  InventorySortMethod
} from './Inventory.Type'
import { usePlayerInventory } from './UsePlayerInventory.Hook'
import { useInventoryDisplayFormatStore } from '@/Stores/InventoryDisplayFormat.Store'

import { usePlayerProfile } from '@/Helpers/Systems/Profile/UsePlayerProfile.Hook'
import { getNextSortDirection } from '@/Helpers/Systems/Sorting/Index'

export function useInventoryScreen() {
  const { items: inventory, status } = usePlayerInventory()
  const { profile } = usePlayerProfile()
  const availableGifts = profile?.availableGifts ?? 0
  const digitalEnergy = profile?.digitalEnergy ?? 0
  const codeFragments = profile?.codeFragments ?? 0
  const speciesCodes = profile?.speciesCodes ?? {}
  const fieldCodes = profile?.fieldCodes ?? {}
  const attributeCodes = profile?.attributeCodes ?? {}
  const [activeTab, setActiveTab] = useState<InventoryScreenTab>('items')
  const displayFormat = useInventoryDisplayFormatStore(
    (state) => state.displayFormat
  )
  const setDisplayFormat = useInventoryDisplayFormatStore(
    (state) => state.setDisplayFormat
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
    status,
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
