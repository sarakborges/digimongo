import type { ReactNode } from 'react'

import { GameDataTable } from '../../../../DesignSystem/GameDataTable'
import type { CatalogItem, ItemCategory } from '../../../../Types'
import { InventoryItem } from '../InventoryItem'

import './InventoryCategory.style.css'

type OwnedCatalogItem = CatalogItem & { quantity: number; icon?: ReactNode }

type InventoryCategoryProps = {
  category: ItemCategory
  items: OwnedCatalogItem[]
  displayFormat: 'table' | 'list'
}

export function InventoryCategory({
  category,
  items,
  displayFormat
}: InventoryCategoryProps) {
  return (
    <section className="inventory-category">
      <h2 className="game-ui-heading">{category.name}</h2>
      {displayFormat === 'table' ? (
        <div className="inventory-category-table">
          <GameDataTable
            items={items}
            getKey={(item) => item.id}
            columns={2}
            gap={10}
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
    </section>
  )
}
