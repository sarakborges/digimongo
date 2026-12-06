export type PointOfInterest = {
  id: string
  name: string
  category: string
  categoryValue: string
  available: boolean
  osmUrl: string
  imageUrl?: string
  cooldownUntil?: number
  latitude: number
  longitude: number
  tags: Record<string, string>
}
