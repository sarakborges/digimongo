import { GameListItem } from '../../../../DesignSystem/GameListItem'
import type { CatalogItem } from '../../../../Types'
import { FaBoxOpen, FaGift } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './InventoryItem.style.css'

type InventoryItemProps = {
  item: CatalogItem & { quantity: number }
  displayFormat: 'table' | 'list'
}

export function InventoryItem({ item, displayFormat }: InventoryItemProps) {
  const ItemIcon = item.id === 'gift' ? FaGift : FaBoxOpen

  if (displayFormat === 'table') {
    return (
      <div className="inventory-item inventory-item-table" role="listitem">
        <span className="inventory-item-icon" aria-hidden="true">
          <ItemIcon />
        </span>
        <div className="inventory-item-copy">
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </div>
        <span
          className="inventory-item-quantity"
          aria-label={getTexts('GAME_INVENTORY_ITEM_QUANTITY_LABEL', {
            '{{COUNT}}': String(item.quantity)
          })}
        >
          ×{item.quantity}
        </span>
      </div>
    )
  }

  return (
    <GameListItem className="inventory-item">
      <span className="game-list-item-leading inventory-item-icon">
        <ItemIcon aria-hidden="true" />
      </span>
      <span className="game-list-item-copy">
        <strong className="game-list-item-title">{item.name}</strong>
        <span className="game-list-item-description">{item.description}</span>
      </span>
      <span className="game-list-item-trailing">
        <span
          className="inventory-item-quantity"
          aria-label={getTexts('GAME_INVENTORY_ITEM_QUANTITY_LABEL', {
            '{{COUNT}}': String(item.quantity)
          })}
        >
          ×{item.quantity}
        </span>
      </span>
    </GameListItem>
  )
}
