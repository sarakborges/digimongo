import type { CatalogItem, ItemCategory } from '../../../../Types'
import { InventoryItem } from '../InventoryItem'

import './InventoryCategory.style.css'

type OwnedCatalogItem = CatalogItem & { quantity: number }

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
      <h2>{category.name}</h2>
      <div
        className={[
          'inventory-category-items',
          displayFormat === 'table' ? 'inventory-category-items-table' : ''
        ]
          .filter(Boolean)
          .join(' ')}
        role="list"
      >
        {items.map((item) => (
          <InventoryItem
            key={item.id}
            item={item}
            displayFormat={displayFormat}
          />
        ))}
      </div>
    </section>
  )
}
