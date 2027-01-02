import type { Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates } from '@/Types/Index'

import { createPointCollection } from '@/Helpers/Geo/Index'

export function addGameMapSources(
  map: MapLibreMap,
  initialPosition: Coordinates
) {
  map.addSource('player-position', {
    type: 'geojson',
    data: createPointCollection([{ id: 'player', ...initialPosition }])
  })

  map.addSource('spawn-tokens', {
    type: 'geojson',
    data: createPointCollection([])
  })

  map.addSource('pois', {
    type: 'geojson',
    data: { type: 'FeatureCollection', features: [] },
    promoteId: 'id'
  })

  map.addSource('dungeons', {
    type: 'geojson',
    data: { type: 'FeatureCollection', features: [] },
    promoteId: 'dungeonId'
  })
}
