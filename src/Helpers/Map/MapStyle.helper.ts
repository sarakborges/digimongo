import type { Map as MapLibreMap } from 'maplibre-gl'

type MapPaintOverride = {
  layerId: string
  property: 'background-color' | 'fill-color' | 'fill-outline-color' | 'line-color'
  colorToken: string
  colorMix?: {
    token: string
    weight: number
  }
}

type ResolveColorToken = (token: string) => string

function mixHexColors(color: string, mixColor: string, weight: number) {
  const parseColor = (value: string) =>
    value.match(/[\da-f]{2}/gi)?.map((channel) => parseInt(channel, 16)) ?? []

  const colorChannels = parseColor(color)
  const mixChannels = parseColor(mixColor)

  if (colorChannels.length !== 3 || mixChannels.length !== 3) {
    return color
  }

  const mixedChannels = colorChannels.map((channel, index) =>
    Math.round(channel * weight + mixChannels[index] * (1 - weight))
  )

  return `rgb(${mixedChannels.join(', ')})`
}

export function applyMapPalette(
  map: MapLibreMap,
  resolveColorToken: ResolveColorToken
) {
  const mapCyan = {
    token: '--palette-navy',
    weight: 0.2
  }

  const palette: MapPaintOverride[] = [
    {
      layerId: 'background',
      property: 'background-color',
      colorToken: '--palette-navy'
    },
    {
      layerId: 'landuse_residential',
      property: 'fill-color',
      colorToken: '--palette-violet'
    },
    {
      layerId: 'building',
      property: 'fill-color',
      colorToken: '--palette-cyan',
      colorMix: mapCyan
    },
    {
      layerId: 'building',
      property: 'fill-outline-color',
      colorToken: '--palette-cyan-dark',
      colorMix: mapCyan
    },

    {
      layerId: 'park',
      property: 'fill-color',
      colorToken: '--palette-green'
    },
    {
      layerId: 'landcover_wood',
      property: 'fill-color',
      colorToken: '--palette-green'
    },
    {
      layerId: 'landcover_ice_shelf',
      property: 'fill-color',
      colorToken: '--palette-blue'
    },
    {
      layerId: 'landcover_glacier',
      property: 'fill-color',
      colorToken: '--palette-blue'
    },

    {
      layerId: 'water',
      property: 'fill-color',
      colorToken: '--palette-blue'
    },
    {
      layerId: 'waterway',
      property: 'line-color',
      colorToken: '--palette-cyan',
      colorMix: mapCyan
    },

    // Streets use the vibrant cyan palette, distinct from softened building tones.
    {
      layerId: 'highway_path',
      property: 'line-color',
      colorToken: '--palette-cyan'
    },
    {
      layerId: 'highway_minor',
      property: 'line-color',
      colorToken: '--palette-cyan'
    },
    {
      layerId: 'highway_major_casing',
      property: 'line-color',
      colorToken: '--palette-cyan'
    },
    {
      layerId: 'highway_major_inner',
      property: 'line-color',
      colorToken: '--palette-cyan'
    },
    {
      layerId: 'highway_major_subtle',
      property: 'line-color',
      colorToken: '--palette-cyan'
    },
    {
      layerId: 'highway_motorway_casing',
      property: 'line-color',
      colorToken: '--palette-cyan'
    },
    {
      layerId: 'highway_motorway_inner',
      property: 'line-color',
      colorToken: '--palette-cyan'
    },
    {
      layerId: 'highway_motorway_subtle',
      property: 'line-color',
      colorToken: '--palette-cyan'
    },
    {
      layerId: 'highway_motorway_bridge_casing',
      property: 'line-color',
      colorToken: '--palette-cyan'
    },
    {
      layerId: 'highway_motorway_bridge_inner',
      property: 'line-color',
      colorToken: '--palette-cyan'
    },

    {
      layerId: 'aeroway-taxiway',
      property: 'line-color',
      colorToken: '--palette-yellow'
    },
    {
      layerId: 'aeroway-runway-casing',
      property: 'line-color',
      colorToken: '--palette-yellow'
    },
    {
      layerId: 'aeroway-area',
      property: 'fill-color',
      colorToken: '--palette-violet'
    },
    {
      layerId: 'aeroway-runway',
      property: 'line-color',
      colorToken: '--palette-yellow'
    },
    {
      layerId: 'road_area_pier',
      property: 'fill-color',
      colorToken: '--palette-violet'
    },
    {
      layerId: 'road_pier',
      property: 'line-color',
      colorToken: '--palette-yellow'
    },

    {
      layerId: 'railway_transit',
      property: 'line-color',
      colorToken: '--palette-magenta'
    },
    {
      layerId: 'railway_transit_dashline',
      property: 'line-color',
      colorToken: '--palette-violet'
    },
    {
      layerId: 'railway_service',
      property: 'line-color',
      colorToken: '--palette-magenta'
    },
    {
      layerId: 'railway_service_dashline',
      property: 'line-color',
      colorToken: '--palette-violet'
    },
    {
      layerId: 'railway',
      property: 'line-color',
      colorToken: '--palette-magenta'
    },
    {
      layerId: 'railway_dashline',
      property: 'line-color',
      colorToken: '--palette-violet'
    },

    {
      layerId: 'boundary_2',
      property: 'line-color',
      colorToken: '--palette-violet'
    },
    {
      layerId: 'boundary_3',
      property: 'line-color',
      colorToken: '--palette-violet'
    },
    {
      layerId: 'boundary_disputed',
      property: 'line-color',
      colorToken: '--palette-magenta'
    }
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

  // Plaza areas are pedestrian polygons; line paths are intentionally excluded.
  if (map.getSource('openmaptiles') && !map.getLayer('plaza')) {
    map.addLayer(
      {
        id: 'plaza',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'transportation',
        filter: [
          'all',
          ['==', ['geometry-type'], 'Polygon'],
          ['==', ['get', 'class'], 'path'],
          ['==', ['get', 'subclass'], 'pedestrian']
        ],
        paint: {
          'fill-color': resolveColorToken('--palette-green')
        }
      },
      'water'
    )
  }

  // Retail landuse masks overlapping grass and pedestrian fills around large market buildings.
  if (map.getSource('openmaptiles') && !map.getLayer('landuse_retail')) {
    map.addLayer(
      {
        id: 'landuse_retail',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'landuse',
        filter: [
          'all',
          ['match', ['geometry-type'], ['MultiPolygon', 'Polygon'], true, false],
          ['==', ['get', 'class'], 'retail']
        ],
        paint: {
          'fill-color': resolveColorToken('--palette-navy')
        }
      },
      'building'
    )
  }

  for (const override of palette) {
    if (map.getLayer(override.layerId)) {
      const color = resolveColorToken(override.colorToken)
      const resolvedColor = override.colorMix
        ? mixHexColors(
            color,
            resolveColorToken(override.colorMix.token),
            override.colorMix.weight
          )
        : color

      map.setPaintProperty(
        override.layerId,
        override.property,
        resolvedColor
      )
    }
  }
}
