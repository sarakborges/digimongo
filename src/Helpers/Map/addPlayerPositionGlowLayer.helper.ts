import type { Map as MapLibreMap } from 'maplibre-gl'

import {
  GAME_ZOOM,
  MAP_MAX_ZOOM,
  MAP_MIN_ZOOM
} from '../../Constants/Game.constants'

export function addPlayerPositionGlowLayer(
  map: MapLibreMap,
  resolveColorToken: (token: string) => string
) {
  map.addLayer({
    id: 'player-position-glow',
    type: 'circle',
    source: 'player-position',
    paint: {
      'circle-radius': [
        'interpolate',
        ['linear'],
        ['zoom'],
        MAP_MIN_ZOOM,
        17,
        GAME_ZOOM,
        22,
        MAP_MAX_ZOOM,
        30
      ],
      'circle-color': resolveColorToken('--palette-blue'),
      'circle-opacity': 0.28,
      'circle-blur': 0.7
    }
  })
}
