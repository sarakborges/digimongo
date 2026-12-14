import categories from '../Catalogs/item-categories.json'
import items from '../Catalogs/items.json'
import type { CatalogItem, ItemCategory } from '../../Types'

export const ITEM_CATEGORIES = categories as ItemCategory[]
export const ITEM_CATALOG = items as CatalogItem[]
