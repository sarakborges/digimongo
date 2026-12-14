import type { Coordinates } from '../../Types'
import { createPointCollection } from '../Geo'
import type { Map as MapLibreMap } from 'maplibre-gl'

import { ACCESS_POINTS_API_BASE_URL } from '../../Constants/AccessPoints.constants'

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
    data: ACCESS_POINTS_API_BASE_URL
      ? { type: 'FeatureCollection', features: [] }
      : '/data/pois.geojson',
    promoteId: 'id'
  })

  map.addSource('dungeons', {
    type: 'geojson',
    data: ACCESS_POINTS_API_BASE_URL
      ? { type: 'FeatureCollection', features: [] }
      : '/data/dungeons.geojson',
    promoteId: 'dungeonId'
  })
}
