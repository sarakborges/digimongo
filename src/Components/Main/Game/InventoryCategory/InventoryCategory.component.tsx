import type { CatalogItem, ItemCategory } from '../../../../Types'
import { InventoryItem } from '../InventoryItem'

import './InventoryCategory.style.css'

type OwnedCatalogItem = CatalogItem & { quantity: number }

type InventoryCategoryProps = {
  category: ItemCategory
  items: OwnedCatalogItem[]
}

export function InventoryCategory({ category, items }: InventoryCategoryProps) {
  return (
    <section className="inventory-category">
      <h2>{category.name}</h2>
      <div className="inventory-category-items" role="list">
        {items.map((item) => (
          <InventoryItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
