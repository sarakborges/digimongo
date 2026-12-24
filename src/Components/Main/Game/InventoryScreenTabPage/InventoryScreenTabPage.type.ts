import type {
  useInventoryScreen
} from '../../../../Helpers/Systems/Inventory/useInventoryScreen.hook'

export type InventoryScreenState = ReturnType<typeof useInventoryScreen>
export type InventoryCategoryGroup =
  InventoryScreenState['itemCategories'][number]

export type InventoryScreenTabPageProps = {
  tab: 'items' | 'resources'
  itemCategories: InventoryCategoryGroup[]
  resourceCategories: InventoryCategoryGroup[]
  displayFormat: 'table' | 'list'
}
