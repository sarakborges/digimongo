import type { Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates } from '../../Types'

import { createRadiusPolygon } from '../Geo'

export function addPlayerRangeLayer(
  map: MapLibreMap,
  initialPosition: Coordinates,
  resolveColorToken: (token: string) => string
) {
  map.addSource('player-range', {
    type: 'geojson',
    data: createRadiusPolygon(initialPosition, 0.1)
  })

  map.addLayer({
    id: 'player-range-fill',
    type: 'fill',
    source: 'player-range',
    paint: {
      'fill-color': resolveColorToken('--palette-blue'),
      'fill-opacity': 0.24
    }
  })
}
