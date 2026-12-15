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
  const features = map.queryRenderedFeatures(point, {
    layers: INTERACTIVE_MAP_LAYERS
  })

  return (
    INTERACTIVE_MAP_LAYERS.find((layerId) =>
      features.some((feature) => feature.layer.id === layerId)
    ) ?? null
  )
}
