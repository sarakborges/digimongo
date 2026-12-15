import type { Map as MapLibreMap } from 'maplibre-gl'

const INTERACTIVE_MAP_LAYERS = [
  'spawn-token-art',
  'dungeon-marker',
  'poi-marker',
  'player-position-marker'
]

export function getTopmostMapInteractionLayer(
  map: MapLibreMap,
  point: { x: number; y: number }
): string | null {
  const feature = map.queryRenderedFeatures(point, {
    layers: INTERACTIVE_MAP_LAYERS
  })[0]

  return feature?.layer.id ?? null
}
