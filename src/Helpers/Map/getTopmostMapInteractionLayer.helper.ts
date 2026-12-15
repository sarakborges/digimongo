import type { Map as MapLibreMap } from 'maplibre-gl'

const INTERACTIVE_MAP_LAYERS = [
  'spawn-token-art',
  'spawn-token-fallback-core',
  'spawn-token-fallback-body',
  'spawn-token-fallback-outline',
  'dungeon-marker',
  'poi-marker',
  'player-position-marker'
]

export function getTopmostMapInteractionLayer(
  map: MapLibreMap,
  point: ReturnType<MapLibreMap['project']>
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
