import type { FeatureCollection, Point } from 'geojson'

import type { AccessPointFeatureCollection } from './AccessPointFeature.type'
import type { SpawnInstance } from './SpawnInstance.type'

export type DungeonMapFeatureProperties = {
  dungeonId: string
  poiId: string
  poiName: string
  poiCategory: string | null
  poiCategoryValue: string | null
  poiCellId: string
  dungeonCellId: string
  distributionVersion: number
  imageUrl?: string
}

export type DungeonFeatureCollection = FeatureCollection<
  Point,
  DungeonMapFeatureProperties
>

export type WorldSnapshot = {
  accessPoints: AccessPointFeatureCollection
  dungeons: DungeonFeatureCollection
  spawns: SpawnInstance[]
}
