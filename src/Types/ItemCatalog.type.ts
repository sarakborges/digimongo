export type ItemCategory = {
  id: string
  name: string
  sortOrder?: number
  enabled?: boolean
}

export type CatalogItem = {
  id: string
  categoryId: string
  name: string
  description: string
  artwork?: string
  action?: string | null
  actionEnabled?: boolean
  maxQuantity?: number | null
  sortOrder?: number
  enabled?: boolean
}
