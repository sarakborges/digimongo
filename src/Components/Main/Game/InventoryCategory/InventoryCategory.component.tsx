import { useId, useState } from 'react'
import type { ReactNode } from 'react'

import { GameDataTable } from '../../../../DesignSystem/GameDataTable'
import type { CatalogItem, ItemCategory } from '../../../../Types'
import { FaChevronDown, FaChevronRight } from 'react-icons/fa6'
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
  const [expanded, setExpanded] = useState(true)
  const contentId = useId()

  return (
    <section className="inventory-category">
      <h2 className="inventory-category-heading">
        <button
          type="button"
          className="inventory-category-toggle"
          aria-expanded={expanded}
          aria-controls={contentId}
          onClick={() => setExpanded((current) => !current)}
        >
          <span>{category.name}</span>
          {expanded ? (
            <FaChevronDown aria-hidden="true" />
          ) : (
            <FaChevronRight aria-hidden="true" />
          )}
        </button>
      </h2>
      <div
        id={contentId}
        className="inventory-category-content"
        hidden={!expanded}
      >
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
      </div>
    </section>
  )
}
