import { getTexts } from '../../Language'

const inventoryItemTextKeys = {
  gift: {
    name: 'GAME_INVENTORY_ITEM_GIFT_NAME',
    description: 'GAME_INVENTORY_ITEM_GIFT_DESCRIPTION'
  },
  'digimental-of-courage': {
    name: 'GAME_INVENTORY_ITEM_DIGIMENTAL_OF_COURAGE_NAME',
    description: 'GAME_INVENTORY_ITEM_DIGIMENTAL_OF_COURAGE_DESCRIPTION'
  }
} as const

export function getInventoryItemTexts(itemId: string) {
  const keys =
    inventoryItemTextKeys[itemId as keyof typeof inventoryItemTextKeys]
  if (!keys) throw new Error('Missing inventory item localization: ' + itemId)

  return {
    name: getTexts(keys.name),
    description: getTexts(keys.description)
  }
}
