import { FaBoxOpen, FaGift } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { DataGridEntry } from '@/DesignSystem/DataGridEntry'
import { ListItem } from '@/DesignSystem/ListItem'

import type { InventoryItemProps } from '@/Components/molecules/InventoryItem/InventoryItem.type'
import '@/Components/molecules/InventoryItem/InventoryItem.style.css'

export function InventoryItem({ item, displayFormat }: InventoryItemProps) {
  const icon =
    item.icon ??
    (item.id === 'gift' ? (
      <FaGift aria-hidden="true" />
    ) : (
      <FaBoxOpen aria-hidden="true" />
    ))
  const quantityLabel = getTexts('GAME_INVENTORY_ITEM_QUANTITY_LABEL', {
    '{{COUNT}}': String(item.quantity)
  })
  const quantity = (
    <span className="inventory-item-quantity" aria-label={quantityLabel}>
      x{item.quantity}
    </span>
  )
  const leading = (
    <span className="inventory-item-list-visual">
      {item.artwork ? (
        <img src={item.artwork} alt="" draggable={false} />
      ) : (
        icon
      )}
    </span>
  )
  const tableVisual = item.artwork ? (
    <img src={item.artwork} alt="" draggable={false} />
  ) : (
    icon
  )
  const content = (
    <>
      <strong className="inventory-item-title" data-slot="title">
        {item.name}
      </strong>
      {item.description && (
        <span
          className="inventory-item-description"
          data-slot="description"
        >
          {item.description}
        </span>
      )}
    </>
  )

  if (displayFormat === 'table') {
    return (
      <DataGridEntry
        visual={
          <span className="inventory-item-table-visual">{tableVisual}</span>
        }
        title={item.name}
        meta={quantity}
      />
    )
  }

  return (
    <ListItem
      leadingSize="artwork"
      leading={leading}
      content={content}
      trailing={quantity}
    />
  )
}
