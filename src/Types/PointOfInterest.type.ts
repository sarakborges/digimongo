export type PointOfInterest = {
  id: string
  name: string
  category: string
  categoryValue: string
  available: boolean
  osmUrl: string
  latitude: number
  longitude: number
  tags: Record<string, string>
}
