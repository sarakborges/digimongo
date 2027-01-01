import { resolveMapColorToken } from './ResolveMapColorToken.Helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates } from '@/Types/Index'

import {
  addDungeonLayers,
  addGameMapSources,
  addPlayerPositionGlowLayer,
  addPlayerProfileMarker,
  addPlayerRangeLayer,
  addPointOfInterestLayers,
  addSpawnTokenLayers,
  applyMapPalette
} from '@/Helpers/Map/Index'

export function initializeGameMapLayers(
  map: MapLibreMap,
  initialPosition: Coordinates
) {
  applyMapPalette(map, resolveMapColorToken)
  addPlayerRangeLayer(map, initialPosition, resolveMapColorToken)
  addGameMapSources(map, initialPosition)
  addPlayerPositionGlowLayer(map, resolveMapColorToken)
  addPlayerProfileMarker(map, resolveMapColorToken)
  addSpawnTokenLayers(map, resolveMapColorToken)
  addPointOfInterestLayers(map, resolveMapColorToken)
  addDungeonLayers(map, resolveMapColorToken)

  for (const layerId of ['dungeon-glow', 'dungeon-shadow', 'dungeon-marker']) {
    map.setLayoutProperty(layerId, 'visibility', 'none')
  }
}
