export type PointOfInterestImageAttribution = {
  source: string
  sourceUrl?: string
  artist?: string
  credit?: string
  license?: string
  licenseUrl?: string
}

export type PointOfInterest = {
  id: string
  name: string
  category: string
  categoryValue: string
  available: boolean
  osmUrl: string
  imageUrl?: string
  imageAttribution?: PointOfInterestImageAttribution
  cooldownUntil?: number
  latitude: number
  longitude: number
  tags: Record<string, string>
}
