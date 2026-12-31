import type { CatalogItem, ItemCategory } from '@/Types'

import { GIFT_ITEM } from './Gift.Item'
import { GIFTS_ITEM_CATEGORY } from './Gifts.ItemCategory-category'

export { GIFT_ITEM } from './Gift.Item'
export { GIFTS_ITEM_CATEGORY } from './Gifts.ItemCategory-category'

export const ITEM_CATEGORIES: ItemCategory[] = [GIFTS_ITEM_CATEGORY]

export const ITEM_CATALOG: CatalogItem[] = [GIFT_ITEM]
