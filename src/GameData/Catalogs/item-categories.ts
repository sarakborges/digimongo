import type { ItemCategory } from '../../Types'

// prettier-ignore
export const ITEM_CATEGORIES = [
  {
    "id": "gifts",
    "name": "Gifts",
    "sortOrder": 1,
    "enabled": true
  },
  {
    "id": "evolution-materials",
    "name": "Evolution Materials",
    "sortOrder": 2,
    "enabled": true
  }
] satisfies ItemCategory[]

export default ITEM_CATEGORIES
