import type { Map as MapLibreMap } from 'maplibre-gl'

import {
  GAME_ZOOM,
  MAP_MAX_ZOOM,
  MAP_MIN_ZOOM
} from '../../Constants/Game.constants'

export function addDigimonTokenArtLayer(map: MapLibreMap) {
  map.addLayer({
    id: 'spawn-token-art',
    type: 'symbol',
    source: 'spawn-tokens',
    layout: {
      'icon-image': ['concat', 'digimon-token-', ['get', 'speciesId']],
      'icon-size': [
        'interpolate',
        ['linear'],
        ['zoom'],
        MAP_MIN_ZOOM,
        0.8,
        GAME_ZOOM,
        1,
        MAP_MAX_ZOOM,
        1.4
      ],
      'icon-anchor': 'center',
      'icon-allow-overlap': true,
      'icon-ignore-placement': true,
      'icon-padding': 0,
      'icon-rotation-alignment': 'viewport',
      'icon-pitch-alignment': 'viewport'
    },
    paint: {
      'icon-opacity': 1,
      'icon-opacity-transition': {
        duration: 200
      }
    }
  })
}
