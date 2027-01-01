import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates } from '@/Types/Index'

export type MapPointCollection = Extract<
  Awaited<ReturnType<GeoJSONSource['getData']>>,
  { type: 'FeatureCollection' }
>

export type IndexedMapPoint = {
  feature: MapPointCollection['features'][number]
  latitude: number
  longitude: number
}

export type MapPointCollectionState = {
  map: MapLibreMap
  sourceId: string
  sourceUnavailableMessage: string
  featureIdProperty: string
  initialPosition: Coordinates
  positionRef: { current: Coordinates | null }
  minimumUpdateDistanceMeters: number
  shouldUpdateDistanceMeters: number
  useLatitudeIndex: boolean
  normalizeTags: boolean
  collection: MapPointCollection | null
  indexedPoints: IndexedMapPoint[]
  lastPosition: Coordinates | null
  lastVisibleIds: string | null
}

export type CreateMapPointCollectionStateProps = {
  map: MapLibreMap
  sourceId: string
  sourceUnavailableMessage: string
  featureIdProperty: string
  initialPosition: Coordinates
  positionRef: { current: Coordinates | null }
  minimumUpdateDistanceMeters: number
  shouldUpdateDistanceMeters: number
  useLatitudeIndex: boolean
  normalizeTags: boolean
}
