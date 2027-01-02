export type PointOfInterest = {
  id: string
  name: string
  category: string
  categoryValue: string
  available: boolean
  osmUrl: string
  imageUrl?: string
  imageAttribution?: string
  imageLicense?: string
  imageLicenseUrl?: string
  imagePageUrl?: string
  cooldownUntil?: number
  latitude: number
  longitude: number
  tags: Record<string, string>
}
