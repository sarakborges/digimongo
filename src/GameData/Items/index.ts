import type { CatalogItem, ItemCategory } from '@/Types'

import { GIFT_ITEM } from './gift.item'
import { GIFTS_ITEM_CATEGORY } from './gifts.item-category'

export { GIFT_ITEM } from './gift.item'
export { GIFTS_ITEM_CATEGORY } from './gifts.item-category'

export const ITEM_CATEGORIES: ItemCategory[] = [GIFTS_ITEM_CATEGORY]

export const ITEM_CATALOG: CatalogItem[] = [GIFT_ITEM]
