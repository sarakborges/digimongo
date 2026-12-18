import type { ExpressionSpecification, Map as MapLibreMap } from 'maplibre-gl'

import {
  GAME_ZOOM,
  MAP_MAX_ZOOM,
  MAP_MIN_ZOOM
} from '../../Constants/Game.constants'

export function addPointOfInterestLayers(
  map: MapLibreMap,
  resolveColorToken: (token: string) => string
) {
  const poiAvailable: ExpressionSpecification = [
    'boolean',
    ['feature-state', 'available'],
    ['get', 'available']
  ]
  const poiColor: ExpressionSpecification = [
    'case',
    ['==', poiAvailable, true],
    resolveColorToken('--palette-blue'),
    resolveColorToken('--palette-violet')
  ]

  map.addLayer({
    id: 'poi-glow',
    type: 'circle',
    source: 'pois',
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
      'circle-color': poiColor,
      'circle-opacity': 0.24,
      'circle-blur': 0.7
    }
  })

  map.addLayer({
    id: 'poi-shadow',
    type: 'circle',
    source: 'pois',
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
    id: 'poi-marker',
    type: 'circle',
    source: 'pois',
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
      'circle-color': poiColor
    }
  })
}
