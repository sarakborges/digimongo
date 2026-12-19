import type { ReactNode } from 'react'

import { GameListItem } from '../../../../DesignSystem/GameListItem'
import type { CatalogItem } from '../../../../Types'
import { FaBoxOpen, FaGift } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './InventoryItem.style.css'

type InventoryItemProps = {
  item: CatalogItem & { quantity: number; icon?: ReactNode }
  displayFormat: 'table' | 'list'
}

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

  if (displayFormat === 'table') {
    return (
      <div className="inventory-item inventory-item-table game-card">
        <span className="inventory-item-icon" aria-hidden="true">
          {icon}
        </span>
        <div className="inventory-item-copy">
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </div>
        <span className="inventory-item-quantity" aria-label={quantityLabel}>
          x{item.quantity}
        </span>
      </div>
    )
  }

  return (
    <GameListItem className="inventory-item">
      <span className="game-list-item-leading inventory-item-icon">
        {icon}
      </span>
      <span className="game-list-item-copy">
        <strong className="game-list-item-title">{item.name}</strong>
        <span className="game-list-item-description">{item.description}</span>
      </span>
      <span className="game-list-item-trailing">
        <span className="inventory-item-quantity" aria-label={quantityLabel}>
          x{item.quantity}
        </span>
      </span>
    </GameListItem>
  )
}
