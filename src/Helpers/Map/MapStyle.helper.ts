import type { Map as MapLibreMap } from 'maplibre-gl'

type MapPaintOverride = {
  layerId: string
  property: 'background-color' | 'fill-color' | 'fill-outline-color' | 'line-color'
  colorToken: string
}

type ResolveColorToken = (token: string) => string

export function applyMapPalette(
  map: MapLibreMap,
  resolveColorToken: ResolveColorToken
) {
  const palette: MapPaintOverride[] = [
    // Digital terrain: near-black indigo with clearly separated city blocks.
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
      colorToken: '--palette-violet'
    },
    {
      layerId: 'building',
      property: 'fill-outline-color',
      colorToken: '--palette-cyan'
    },

    // Biomes: emerald and turquoise rather than more blue-grey.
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

    // Water: saturated cobalt with cyan waterways.
    {
      layerId: 'water',
      property: 'fill-color',
      colorToken: '--palette-blue'
    },
    {
      layerId: 'waterway',
      property: 'line-color',
      colorToken: '--palette-cyan'
    },

    // Local paths in teal; main avenues in bright cyan.
    {
      layerId: 'highway_path',
      property: 'line-color',
      colorToken: '--palette-cyan'
    },
    {
      layerId: 'highway_minor',
      property: 'line-color',
      colorToken: '--palette-blue'
    },
    {
      layerId: 'highway_major_casing',
      property: 'line-color',
      colorToken: '--palette-violet'
    },
    {
      layerId: 'highway_major_inner',
      property: 'line-color',
      colorToken: '--palette-cyan'
    },
    {
      layerId: 'highway_major_subtle',
      property: 'line-color',
      colorToken: '--palette-violet'
    },

    // Motorways in coral/orange, clearly distinct from local roads.
    {
      layerId: 'highway_motorway_casing',
      property: 'line-color',
      colorToken: '--palette-magenta'
    },
    {
      layerId: 'highway_motorway_inner',
      property: 'line-color',
      colorToken: '--palette-orange'
    },
    {
      layerId: 'highway_motorway_subtle',
      property: 'line-color',
      colorToken: '--palette-violet'
    },
    {
      layerId: 'highway_motorway_bridge_casing',
      property: 'line-color',
      colorToken: '--palette-magenta'
    },
    {
      layerId: 'highway_motorway_bridge_inner',
      property: 'line-color',
      colorToken: '--palette-orange'
    },

    // Airfields and piers use amber tones.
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

    // Railways use a clear magenta/violet signal.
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

    // Boundaries remain subdued so the play area stays prominent.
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

  for (const override of palette) {
    if (map.getLayer(override.layerId)) {
      map.setPaintProperty(
        override.layerId,
        override.property,
        resolveColorToken(override.colorToken)
      )
    }
  }
}
