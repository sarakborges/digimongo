import type { CatalogItem } from '../../../../Types'

import { FaBoxOpen, FaGift } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './InventoryItem.style.css'

type InventoryItemProps = {
  item: CatalogItem & { quantity: number }
}

export function InventoryItem({ item }: InventoryItemProps) {
  const ItemIcon = item.id === 'gift' ? FaGift : FaBoxOpen

  return (
    <li className="inventory-item">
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
    </li>
  )
}
