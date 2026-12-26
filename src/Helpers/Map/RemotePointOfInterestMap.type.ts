import type { Coordinates } from '../../Types'
import type { Map as MapLibreMap } from 'maplibre-gl'

import type { AccessPointFeature } from '../../Types/AccessPointFeature.type'

export type IndexedRemotePoint = {
  feature: AccessPointFeature
  latitude: number
  longitude: number
}

export type RemotePointCollection = {
  type: 'FeatureCollection'
  features: AccessPointFeature[]
}

export type RemotePointOfInterestMapState = {
  map: MapLibreMap
  initialPosition: Coordinates
  positionRef: { current: Coordinates | null }
  canFetchMissingCells: () => boolean
  collection: RemotePointCollection
  indexedPoints: IndexedRemotePoint[]
  lastPosition: Coordinates | null
  lastCellSignature: string
  lastCanFetchMissingCells: boolean
  lastFailedAt: number
  requestRevision: number
  isDisposed: boolean
}
