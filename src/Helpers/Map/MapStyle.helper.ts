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
      colorToken: '--color-game-background'
    },
    {
      layerId: 'landuse_residential',
      property: 'fill-color',
      colorToken: '--map-residential'
    },
    {
      layerId: 'building',
      property: 'fill-color',
      colorToken: '--map-building'
    },
    {
      layerId: 'building',
      property: 'fill-outline-color',
      colorToken: '--map-building-outline'
    },

    // Biomes: emerald and turquoise rather than more blue-grey.
    {
      layerId: 'park',
      property: 'fill-color',
      colorToken: '--map-park'
    },
    {
      layerId: 'landcover_wood',
      property: 'fill-color',
      colorToken: '--map-woodland'
    },
    {
      layerId: 'landcover_ice_shelf',
      property: 'fill-color',
      colorToken: '--map-ice'
    },
    {
      layerId: 'landcover_glacier',
      property: 'fill-color',
      colorToken: '--map-ice'
    },

    // Water: saturated cobalt with cyan waterways.
    {
      layerId: 'water',
      property: 'fill-color',
      colorToken: '--map-water'
    },
    {
      layerId: 'waterway',
      property: 'line-color',
      colorToken: '--map-waterway'
    },

    // Local paths in teal; main avenues in bright cyan.
    {
      layerId: 'highway_path',
      property: 'line-color',
      colorToken: '--map-path'
    },
    {
      layerId: 'highway_minor',
      property: 'line-color',
      colorToken: '--map-minor-road'
    },
    {
      layerId: 'highway_major_casing',
      property: 'line-color',
      colorToken: '--map-major-casing'
    },
    {
      layerId: 'highway_major_inner',
      property: 'line-color',
      colorToken: '--map-major-inner'
    },
    {
      layerId: 'highway_major_subtle',
      property: 'line-color',
      colorToken: '--map-major-subtle'
    },

    // Motorways in coral/orange, clearly distinct from local roads.
    {
      layerId: 'highway_motorway_casing',
      property: 'line-color',
      colorToken: '--map-motorway-casing'
    },
    {
      layerId: 'highway_motorway_inner',
      property: 'line-color',
      colorToken: '--map-motorway-inner'
    },
    {
      layerId: 'highway_motorway_subtle',
      property: 'line-color',
      colorToken: '--map-motorway-subtle'
    },
    {
      layerId: 'highway_motorway_bridge_casing',
      property: 'line-color',
      colorToken: '--map-motorway-casing'
    },
    {
      layerId: 'highway_motorway_bridge_inner',
      property: 'line-color',
      colorToken: '--map-motorway-inner'
    },

    // Airfields and piers use amber tones.
    {
      layerId: 'aeroway-taxiway',
      property: 'line-color',
      colorToken: '--map-aeroway-taxiway'
    },
    {
      layerId: 'aeroway-runway-casing',
      property: 'line-color',
      colorToken: '--map-aeroway-taxiway'
    },
    {
      layerId: 'aeroway-area',
      property: 'fill-color',
      colorToken: '--map-aeroway-area'
    },
    {
      layerId: 'aeroway-runway',
      property: 'line-color',
      colorToken: '--map-aeroway-runway'
    },
    {
      layerId: 'road_area_pier',
      property: 'fill-color',
      colorToken: '--map-pier-area'
    },
    {
      layerId: 'road_pier',
      property: 'line-color',
      colorToken: '--map-pier'
    },

    // Railways use a clear magenta/violet signal.
    {
      layerId: 'railway_transit',
      property: 'line-color',
      colorToken: '--map-railway-transit'
    },
    {
      layerId: 'railway_transit_dashline',
      property: 'line-color',
      colorToken: '--map-railway-transit-dash'
    },
    {
      layerId: 'railway_service',
      property: 'line-color',
      colorToken: '--map-railway-service'
    },
    {
      layerId: 'railway_service_dashline',
      property: 'line-color',
      colorToken: '--map-railway-service-dash'
    },
    {
      layerId: 'railway',
      property: 'line-color',
      colorToken: '--map-railway'
    },
    {
      layerId: 'railway_dashline',
      property: 'line-color',
      colorToken: '--map-railway-dash'
    },

    // Boundaries remain subdued so the play area stays prominent.
    {
      layerId: 'boundary_2',
      property: 'line-color',
      colorToken: '--map-boundary-secondary'
    },
    {
      layerId: 'boundary_3',
      property: 'line-color',
      colorToken: '--map-boundary-tertiary'
    },
    {
      layerId: 'boundary_disputed',
      property: 'line-color',
      colorToken: '--map-boundary-disputed'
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
