import type { CatalogItem } from '@/Types/Index'

export const GIFT_ITEM: CatalogItem = {
  id: 'gift',
  categoryId: 'gifts',
  name: 'Gift',
  description: 'A gift that you can send to your friends so they get rewards.',
  action: 'send_gift',
  actionEnabled: false,
  maxQuantity: 20,
  sortOrder: 1,
  enabled: true,
  artwork: '/itens/gift.png'
}
