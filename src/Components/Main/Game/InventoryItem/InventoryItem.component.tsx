import { FaBoxOpen, FaGift } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { GameDataTableEntry } from '@/DesignSystem/GameDataTableEntry'
import { GameListItem } from '@/DesignSystem/GameListItem'

import '@/Components/Main/Game/InventoryItem/InventoryItem.style.css'
import type { InventoryItemProps } from '@/Components/Main/Game/InventoryItem/InventoryItem.type'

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
  const leading = item.artwork ? (
    <img
      className="inventory-item-list-artwork"
      src={item.artwork}
      alt=""
      draggable={false}
    />
  ) : (
    icon
  )
  const tableVisual = item.artwork ? (
    <img src={item.artwork} alt="" draggable={false} />
  ) : (
    icon
  )
  const content = (
    <>
      <strong
        className="inventory-item-title"
        data-slot="title"
      >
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
      <GameDataTableEntry
        visual={
          <span className="inventory-item-table-visual">{tableVisual}</span>
        }
        title={item.name}
        meta={quantity}
      />
    )
  }

  return (
    <GameListItem
      leadingSize="artwork"
      leading={leading}
      content={content}
      trailing={quantity}
    />
  )
}
