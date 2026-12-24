import type { useInventoryScreen } from '../../../../Helpers/Systems/Inventory/useInventoryScreen.hook'

type InventoryScreenState = ReturnType<typeof useInventoryScreen>
type InventoryCategoryGroup = InventoryScreenState['itemCategories'][number]

export type InventoryScreenTabPageProps = {
  tab: 'items' | 'resources'
  itemCategories: InventoryCategoryGroup[]
  resourceCategories: InventoryCategoryGroup[]
  displayFormat: 'table' | 'list'
}
