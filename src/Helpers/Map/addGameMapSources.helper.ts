import type { Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates } from '../../Types'

import { createPointCollection } from '../Geo'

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
    data: '/data/pois.geojson',
    promoteId: 'id'
  })

  map.addSource('dungeons', {
    type: 'geojson',
    data: '/data/dungeons.geojson',
    promoteId: 'dungeonId'
  })
}
