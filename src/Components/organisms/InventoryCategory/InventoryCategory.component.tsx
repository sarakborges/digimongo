import { FaBoxOpen, FaGift } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { useInventoryDisplayFormatStore } from '@/stores/InventoryDisplayFormat.Store'

import { DataView } from '@/Components/organisms/DataView/Index'
import '@/Components/organisms/InventoryCategory/InventoryCategory.style.css'
import type { InventoryCategoryProps } from '@/Components/organisms/InventoryCategory/InventoryCategory.type'

export function InventoryCategory({
  category,
  items
}: InventoryCategoryProps) {
  const displayFormat = useInventoryDisplayFormatStore(
    (state) => state.displayFormat
  )

  return (
    <div className="inventory-category" data-format={displayFormat}>
      <DataView
        groups={[{ label: category.name, items }]}
        displayFormat={displayFormat}
        getPresentation={(item) => {
          const icon =
            item.icon ??
            (item.id === 'gift' ? (
              <FaGift aria-hidden="true" />
            ) : (
              <FaBoxOpen aria-hidden="true" />
            ))
          const quantityLabel = getTexts(
            'GAME_INVENTORY_ITEM_QUANTITY_LABEL',
            { '{{COUNT}}': String(item.quantity) }
          )
          const quantity = (
            <span
              className="inventory-item-quantity"
              aria-label={quantityLabel}
            >
              x{item.quantity}
            </span>
          )

          return {
            visual: (
              <span className="inventory-item-visual">
                {item.artwork ? (
                  <img src={item.artwork} alt="" draggable={false} />
                ) : (
                  icon
                )}
              </span>
            ),
            leadingSize: 'artwork',
            title: (
              <span className="inventory-item-title">{item.name}</span>
            ),
            description: item.description ? (
              <span className="inventory-item-description">
                {item.description}
              </span>
            ) : null,
            meta: quantity,
            trailing: quantity
          }
        }}
      />
    </div>
  )
}
