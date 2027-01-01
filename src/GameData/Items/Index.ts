import { DIGIMENTAL_COURAGE_ITEM } from './DigimentalCourage.Item'
import { EVOLUTION_MATERIALS_ITEM_CATEGORY } from './EvolutionMaterials.ItemCategory'
import { GIFT_ITEM } from './Gift.Item'
import { GIFTS_ITEM_CATEGORY } from './Gifts.ItemCategory'

import type { CatalogItem, ItemCategory } from '@/Types/Index'

export { DIGIMENTAL_COURAGE_ITEM } from './DigimentalCourage.Item'
export { GIFT_ITEM } from './Gift.Item'
export { EVOLUTION_MATERIALS_ITEM_CATEGORY } from './EvolutionMaterials.ItemCategory'
export { GIFTS_ITEM_CATEGORY } from './Gifts.ItemCategory'

export const ITEM_CATEGORIES: ItemCategory[] = [
  EVOLUTION_MATERIALS_ITEM_CATEGORY,
  GIFTS_ITEM_CATEGORY
]

export const ITEM_CATALOG: CatalogItem[] = [
  DIGIMENTAL_COURAGE_ITEM,
  GIFT_ITEM
]
