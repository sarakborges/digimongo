import type { CatalogItem } from '../../Types'

// prettier-ignore
export const ITEM_CATALOG = [
  {
    "id": "gift",
    "categoryId": "gifts",
    "name": "Gift",
    "action": "send_gift",
    "actionEnabled": false,
    "maxQuantity": 20,
    "sortOrder": 1,
    "enabled": true,
    "description": "A gift that you can send to your friends so they get rewards.",
    "artwork": "/itens/gift.png"
  },
  {
    "id": "digimental-of-courage",
    "categoryId": "evolution-materials",
    "name": "Digimental of Courage",
    "actionEnabled": false,
    "sortOrder": 1,
    "enabled": true,
    "description": "A Digimental that grants V-mon the power to evolve into Fladramon.",
    "artwork": "/itens/digimental-courage.png"
  }
] satisfies CatalogItem[]

export default ITEM_CATALOG
