export type ItemCategory = {
  id: string
  name: string
  sortOrder?: number
  enabled?: boolean
  artwork?: string
}

export type CatalogItem = {
  id: string
  categoryId: string
  name: string
  description: string
  action?: string | null
  actionEnabled?: boolean
  maxQuantity?: number | null
  sortOrder?: number
  enabled?: boolean
}
