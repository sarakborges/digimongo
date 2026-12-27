import type { Map as MapLibreMap } from 'maplibre-gl'

import type { attachMapBearingRotation } from '../../Map/attachMapBearingRotation.helper'
import type { createDungeonMap } from '../../Map/createDungeonMap.helper'
import type { createPointOfInterestMap } from '../../Map/createPointOfInterestMap.helper'
import type { GameMapSessionState } from './GameMapSessionState.type'

export type GameMapSessionResources = {
  map: MapLibreMap
  mapBearingRotation: ReturnType<typeof attachMapBearingRotation>
  sessionState: GameMapSessionState
  resizeObserver: ResizeObserver | null
  poiMap: ReturnType<typeof createPointOfInterestMap>
  dungeonMap: ReturnType<typeof createDungeonMap>
}
