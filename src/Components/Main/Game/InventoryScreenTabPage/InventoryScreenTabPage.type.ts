import type {
  InventoryCategoryGroup,
  InventoryScreenTab
} from '../../../../Helpers/Systems/Inventory'

export type InventoryScreenTabPageProps = {
  tab: InventoryScreenTab
  itemCategories: InventoryCategoryGroup[]
  resourceCategories: InventoryCategoryGroup[]
  displayFormat: 'table' | 'list'
}
