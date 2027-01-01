import { useInventoryDisplayFormatStore } from '@/stores/InventoryDisplayFormat.Store'

import { DataGrid } from '@/DesignSystem/DataGrid'

import { CollapsibleListGroup } from '@/Components/molecules/CollapsibleListGroup'
import { InventoryItem } from '@/Components/molecules/InventoryItem'
import '@/Components/organisms/InventoryCategory/InventoryCategory.style.css'
import type { InventoryCategoryProps } from '@/Components/organisms/InventoryCategory/InventoryCategory.type'

export function InventoryCategory({
  category,
  items
}: InventoryCategoryProps) {
  const displayFormat = useInventoryDisplayFormatStore(
    (state) => state.displayFormat
  )

  return (
    <CollapsibleListGroup label={category.name}>
      {displayFormat === 'table' ? (
        <div className="inventory-category-table">
          <DataGrid
            items={items}
            getKey={(item) => item.id}
            renderItem={(item) => (
              <InventoryItem item={item} displayFormat="table" />
            )}
          />
        </div>
      ) : (
        <div className="inventory-category-items" role="list">
          {items.map((item) => (
            <InventoryItem key={item.id} item={item} displayFormat="list" />
          ))}
        </div>
      )}
    </CollapsibleListGroup>
  )
}
