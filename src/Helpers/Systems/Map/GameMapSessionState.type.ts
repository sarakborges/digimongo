import type { MutableRefObject } from 'react'

import type { Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates } from '@/Types/Index'
import type { WorldSnapshot } from '@/Types/WorldSnapshot.Type'

export type WorldSnapshotHandler = (snapshot: WorldSnapshot) => Promise<void>

export type GameMapSessionState = {
  isDisposed: boolean
  dungeonMapReady: boolean
  rangeAnimationStarted: boolean
  stopPlayerRangeAnimation: (() => void) | null
}

export type GameMapRangePointCollection = {
  shouldUpdate: (position: Coordinates) => boolean
}

export type GameMapPointOfInterestMap = GameMapRangePointCollection & {
  updateVisiblePointOfInterests: (position: Coordinates) => Promise<void>
}

export type GameMapDungeonMap = GameMapRangePointCollection & {
  updateVisibleDungeons: (position: Coordinates) => Promise<void>
}

export type StartGameMapRangeAnimationOptions = {
  state: GameMapSessionState
  map: MapLibreMap
  initialPosition: Coordinates
  positionRef: MutableRefObject<Coordinates | null>
  canInteractWithWorld: () => boolean
  poiMap: GameMapPointOfInterestMap
  dungeonMap: GameMapDungeonMap
}
