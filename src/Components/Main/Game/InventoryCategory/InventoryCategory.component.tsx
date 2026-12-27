import { useId, useState } from 'react'

import { FaChevronDown, FaChevronRight } from 'react-icons/fa6'

import { GameDataTable } from '@/DesignSystem/GameDataTable'

import '@/Components/Main/Game/InventoryCategory/InventoryCategory.style.css'
import type { InventoryCategoryProps } from '@/Components/Main/Game/InventoryCategory/InventoryCategory.type'
import { InventoryItem } from '@/Components/Main/Game/InventoryItem'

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
            <FaChevronDown data-slot="toggle-icon" aria-hidden="true" />
          ) : (
            <FaChevronRight data-slot="toggle-icon" aria-hidden="true" />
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
              <InventoryItem key={item.id} item={item} displayFormat="list" />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
