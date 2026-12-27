import type {
  InventoryCategoryProps
} from '@/Components/Main/Game/InventoryCategory/InventoryCategory.type'
import { GameDataTable } from '@/DesignSystem/GameDataTable'
import { GameListGroup } from '@/Components/Main/Game/GameListGroup'
import { InventoryItem } from '@/Components/Main/Game/InventoryItem'
import '@/Components/Main/Game/InventoryCategory/InventoryCategory.style.css'

export function InventoryCategory({
  category,
  items,
  displayFormat
}: InventoryCategoryProps) {
  return (
    <GameListGroup label={category.name}>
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
            <InventoryItem
              key={item.id}
              item={item}
              displayFormat="list"
            />
          ))}
        </div>
      )}
    </GameListGroup>
  )
}
