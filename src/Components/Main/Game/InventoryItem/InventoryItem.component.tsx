import { GameDataTableEntry } from '../../../../DesignSystem/GameDataTableEntry'
import { GameListItem } from '../../../../DesignSystem/GameListItem'
import type { InventoryItemProps } from './InventoryItem.type'
import { FaBoxOpen, FaGift } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './InventoryItem.style.css'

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
        visual={icon}
        title={item.name}
        meta={quantity}
        variant="inventory"
      />
    )
  }

  return (
    <GameListItem className="inventory-item">
      <span className="game-list-item-leading" data-variant="inventory-icon">
        {icon}
      </span>
      <span className="game-list-item-copy">
        <strong className="game-list-item-title">{item.name}</strong>
        {item.description && (
          <span className="game-list-item-description">{item.description}</span>
        )}
      </span>
      <span className="game-list-item-trailing">{quantity}</span>
    </GameListItem>
  )
}
