import { ITEM_CATALOG } from '@/GameData/Items/Index'

import { getTexts } from '@/Helpers/Language/Index'

export function getInventoryItemTexts(itemId: string) {
  const item = ITEM_CATALOG.find((catalogItem) => catalogItem.id === itemId)

  if (!item) {
    return {
      name: itemId,
      description: ''
    }
  }

  if (item.id === 'gift') {
    return {
      name: getTexts('GAME_INVENTORY_ITEM_GIFT_NAME'),
      description: getTexts('GAME_INVENTORY_ITEM_GIFT_DESCRIPTION')
    }
  }

  if (item.id === 'digimental-of-courage') {
    return {
      name: getTexts('GAME_INVENTORY_ITEM_DIGIMENTAL_OF_COURAGE_NAME'),
      description: getTexts(
        'GAME_INVENTORY_ITEM_DIGIMENTAL_OF_COURAGE_DESCRIPTION'
      )
    }
  }

  return {
    name: item.name,
    description: item.description
  }
}
