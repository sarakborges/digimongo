import type { Map as MapLibreMap } from 'maplibre-gl'

import {
  GAME_ZOOM,
  MAP_MAX_ZOOM,
  MAP_MIN_ZOOM
} from '../../Constants/Game.constants'

export function addDungeonLayers(
  map: MapLibreMap,
  resolveColorToken: (token: string) => string
) {
  const dungeonColor = resolveColorToken('--palette-yellow')

  map.addLayer({
    id: 'dungeon-glow',
    type: 'circle',
    source: 'dungeons',
    paint: {
      'circle-radius': [
        'interpolate',
        ['linear'],
        ['zoom'],
        MAP_MIN_ZOOM,
        10,
        GAME_ZOOM,
        13,
        MAP_MAX_ZOOM,
        18
      ],
      'circle-color': dungeonColor,
      'circle-opacity': 0.24,
      'circle-blur': 0.7
    }
  })

  map.addLayer({
    id: 'dungeon-shadow',
    type: 'circle',
    source: 'dungeons',
    paint: {
      'circle-radius': [
        'interpolate',
        ['linear'],
        ['zoom'],
        MAP_MIN_ZOOM,
        5,
        GAME_ZOOM,
        7,
        MAP_MAX_ZOOM,
        10
      ],
      'circle-color': resolveColorToken('--palette-navy'),
      'circle-opacity': 0.48,
      'circle-blur': 0.35,
      'circle-translate': [0, 4],
      'circle-translate-anchor': 'viewport'
    }
  })

  map.addLayer({
    id: 'dungeon-marker',
    type: 'circle',
    source: 'dungeons',
    paint: {
      'circle-radius': [
        'interpolate',
        ['linear'],
        ['zoom'],
        MAP_MIN_ZOOM,
        5,
        GAME_ZOOM,
        7,
        MAP_MAX_ZOOM,
        10
      ],
      'circle-color': dungeonColor
    }
  })
}
