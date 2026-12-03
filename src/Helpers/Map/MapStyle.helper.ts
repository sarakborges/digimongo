import type { Map as MapLibreMap } from 'maplibre-gl';

type MapPaintOverride = {
  layerId: string;
  property: 'background-color' | 'fill-color' | 'fill-outline-color' | 'line-color';
  color: string;
};

type MapPaintOverride = {
  layerId: string;
  property: 'background-color' | 'fill-color' | 'fill-outline-color' | 'line-color';
  color: string;
};

export function applyMapPalette(map: MapLibreMap) {
  const palette: MapPaintOverride[] = [
    // Digital terrain: near-black indigo with clearly separated city blocks.
    { layerId: 'background', property: 'background-color', color: '#050817' },
    { layerId: 'landuse_residential', property: 'fill-color', color: '#17132f' },
    { layerId: 'building', property: 'fill-color', color: '#44346f' },
    { layerId: 'building', property: 'fill-outline-color', color: '#9474d5' },

    // Biomes: emerald and turquoise rather than more blue-grey.
    { layerId: 'park', property: 'fill-color', color: '#075443' },
    { layerId: 'landcover_wood', property: 'fill-color', color: '#0c765f' },
    { layerId: 'landcover_ice_shelf', property: 'fill-color', color: '#28658c' },
    { layerId: 'landcover_glacier', property: 'fill-color', color: '#28658c' },

    // Water: saturated cobalt with cyan waterways.
    { layerId: 'water', property: 'fill-color', color: '#074b91' },
    { layerId: 'waterway', property: 'line-color', color: '#20e0dc' },

    // Local paths in teal; main avenues in bright cyan.
    { layerId: 'highway_path', property: 'line-color', color: '#239b9b' },
    { layerId: 'highway_minor', property: 'line-color', color: '#28748f' },
    { layerId: 'highway_major_casing', property: 'line-color', color: '#8c4bd1' },
    { layerId: 'highway_major_inner', property: 'line-color', color: '#32e4ee' },
    { layerId: 'highway_major_subtle', property: 'line-color', color: '#5a459f' },

    // Motorways in coral/orange, clearly distinct from local roads.
    { layerId: 'highway_motorway_casing', property: 'line-color', color: '#a63f83' },
    { layerId: 'highway_motorway_inner', property: 'line-color', color: '#ff9362' },
    { layerId: 'highway_motorway_subtle', property: 'line-color', color: '#713b86' },
    { layerId: 'highway_motorway_bridge_casing', property: 'line-color', color: '#a63f83' },
    { layerId: 'highway_motorway_bridge_inner', property: 'line-color', color: '#ff9362' },

    // Airfields and piers use amber tones.
    { layerId: 'aeroway-taxiway', property: 'line-color', color: '#c58b49' },
    { layerId: 'aeroway-runway-casing', property: 'line-color', color: '#c58b49' },
    { layerId: 'aeroway-area', property: 'fill-color', color: '#39274e' },
    { layerId: 'aeroway-runway', property: 'line-color', color: '#ffd16a' },
    { layerId: 'road_area_pier', property: 'fill-color', color: '#5a3a68' },
    { layerId: 'road_pier', property: 'line-color', color: '#efb65e' },

    // Railways use a clear magenta/violet signal.
    { layerId: 'railway_transit', property: 'line-color', color: '#e66bff' },
    { layerId: 'railway_transit_dashline', property: 'line-color', color: '#693c91' },
    { layerId: 'railway_service', property: 'line-color', color: '#c66aff' },
    { layerId: 'railway_service_dashline', property: 'line-color', color: '#593a82' },
    { layerId: 'railway', property: 'line-color', color: '#ff6fcf' },
    { layerId: 'railway_dashline', property: 'line-color', color: '#713d99' },

    // Boundaries remain subdued so the play area stays prominent.
    { layerId: 'boundary_2', property: 'line-color', color: '#6c568a' },
    { layerId: 'boundary_3', property: 'line-color', color: '#594a78' },
    { layerId: 'boundary_disputed', property: 'line-color', color: '#a24a8b' },
  ];

  for (const override of palette) {
    if (map.getLayer(override.layerId)) {
      map.setPaintProperty(
        override.layerId,
        override.property,
        override.color,
      );
    }
  }
}
