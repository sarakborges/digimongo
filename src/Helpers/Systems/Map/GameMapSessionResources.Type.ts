import type { GameMapSessionState } from './GameMapSessionState.Type'
import type { Map as MapLibreMap } from 'maplibre-gl'

import type { attachMapBearingRotation } from '@/Helpers/Map/AttachMapBearingRotation.Helper'
import type { createDungeonMap } from '@/Helpers/Map/CreateDungeonMap.Helper'
import type { createPointOfInterestMap } from '@/Helpers/Map/CreatePointOfInterestMap.Helper'

export type GameMapSessionResources = {
  map: MapLibreMap
  mapBearingRotation: ReturnType<typeof attachMapBearingRotation>
  sessionState: GameMapSessionState
  resizeObserver: ResizeObserver | null
  poiMap: ReturnType<typeof createPointOfInterestMap>
  dungeonMap: ReturnType<typeof createDungeonMap>
}
