import type { InventoryScreenStatusProps } from './InventoryScreenStatus.Type'

import { getTexts } from '@/Helpers/Language/Index'

import './InventoryScreenStatus.Style.css'

export function InventoryScreenStatus({ status }: InventoryScreenStatusProps) {
  if (status === 'loading') {
    return (
      <p className="inventory-screen-status" role="status">
        {getTexts('GAME_INVENTORY_LOADING')}
      </p>
    )
  }

  return (
    <div className="inventory-screen-status" role="alert">
      <h2 className="inventory-screen-status-heading" data-slot="title">
        {getTexts('GAME_INVENTORY_ERROR_TITLE')}
      </h2>
      <p data-slot="description">
        {getTexts('GAME_INVENTORY_ERROR_DESCRIPTION')}
      </p>
    </div>
  )
}
