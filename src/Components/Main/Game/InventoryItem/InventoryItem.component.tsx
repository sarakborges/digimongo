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

  if (displayFormat === 'table') {
    return (
      <GameDataTableEntry
        visual={
          item.artwork ? (
            <img src={item.artwork} alt="" draggable={false} />
          ) : (
            icon
          )
        }
        title={item.name}
        meta={quantity}
        variant="inventory"
      />
    )
  }

  return (
    <GameListItem
      variant="inventory"
      leading={icon}
      leadingArtwork={item.artwork}
      title={item.name}
      description={item.description}
      trailing={quantity}
    />
  )
}
