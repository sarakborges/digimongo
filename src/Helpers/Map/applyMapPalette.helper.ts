import type { Map as MapLibreMap } from 'maplibre-gl'

import { MAP_PAINT_OVERRIDES } from '../../Constants/MapPalette.constants'
import { mixHexColors } from './mixHexColors.helper'

type ResolveColorToken = (token: string) => string

export function applyMapPalette(
  map: MapLibreMap,
  resolveColorToken: ResolveColorToken
) {
]

  // Grass, gardens and other green spaces are landcover polygons.
  if (map.getSource('openmaptiles') && !map.getLayer('landcover_grass')) {
    map.addLayer(
      {
        id: 'landcover_grass',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'landcover',
        filter: [
          'all',
          ['==', ['geometry-type'], 'Polygon'],
          ['==', ['get', 'class'], 'grass']
        ],
        paint: {
          'fill-color': resolveColorToken('--palette-green')
        }
      },
      'water'
    )
  }

  // These two paved public squares are mislabeled as grass in OpenFreeMap.
  // Praça Montevidéu: relation 5324354; Praça XV: way 287533461.
  if (map.getLayer('landcover_grass')) {
    map.setFilter('landcover_grass', [
      'all',
      ['==', ['geometry-type'], 'Polygon'],
      ['==', ['get', 'class'], 'grass'],
      ['!=', ['id'], 53243543],
      ['!=', ['id'], 2875334612]
    ])
  }

  for (const override of MAP_PAINT_OVERRIDES) {
    if (map.getLayer(override.layerId)) {
      const color = resolveColorToken(override.colorToken)
      const resolvedColor = override.colorMix
        ? mixHexColors(
            color,
            resolveColorToken(override.colorMix.token),
            override.colorMix.weight
          )
        : color

      map.setPaintProperty(override.layerId, override.property, resolvedColor)
    }
  }
}
