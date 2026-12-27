import type { Coordinates } from '../../../Types'
import {
  addDungeonLayers,
  addGameMapSources,
  addPlayerPositionGlowLayer,
  addPlayerProfileMarker,
  addPlayerRangeLayer,
  addPointOfInterestLayers,
  addSpawnTokenLayers,
  applyMapPalette
} from '../../Map'
import { resolveMapColorToken } from './resolveMapColorToken.helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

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
