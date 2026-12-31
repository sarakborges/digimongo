import { GameDataTable } from '@/DesignSystem/GameDataTable'

import { CollapsibleListGroup } from '@/Components/molecules/CollapsibleListGroup'
import { InventoryItem } from '@/Components/molecules/InventoryItem'
import '@/Components/Main/Game/InventoryCategory/InventoryCategory.style.css'
import type { InventoryCategoryProps } from '@/Components/Main/Game/InventoryCategory/InventoryCategory.type'

export function InventoryCategory({
  category,
  items,
  displayFormat
}: InventoryCategoryProps) {
  return (
    <CollapsibleListGroup label={category.name}>
      {displayFormat === 'table' ? (
        <div className="inventory-category-table">
          <GameDataTable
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
