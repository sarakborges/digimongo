import type { Feature, FeatureCollection, Point } from 'geojson'

export type AccessPointProperties = {
  id?: string
  name?: string
  category?: string
  categoryValue?: string
  available?: boolean
  osmUrl?: string | null
  imageUrl?: string
  originalCoordinates?: [number, number]
  tags?: Record<string, unknown>
}

export type AccessPointFeature = Feature<Point, AccessPointProperties>
export type AccessPointFeatureCollection = FeatureCollection<
  Point,
  AccessPointProperties
>
