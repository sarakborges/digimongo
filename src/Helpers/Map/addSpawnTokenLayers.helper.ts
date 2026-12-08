import type {
  ExpressionSpecification,
  Map as MapLibreMap
} from 'maplibre-gl'

import {
  GAME_ZOOM,
  MAP_MAX_ZOOM,
  MAP_MIN_ZOOM
} from '../../Constants/Game.constants'

type ZoomRadius = {
  minimum: number
  game: number
  maximum: number
}

function createRadius({
  minimum,
  game,
  maximum
}: ZoomRadius): ExpressionSpecification {
  return [
    'interpolate',
    ['linear'],
    ['zoom'],
    MAP_MIN_ZOOM,
    minimum,
    GAME_ZOOM,
    game,
    MAP_MAX_ZOOM,
    maximum
  ]
}

export function addSpawnTokenLayers(
  map: MapLibreMap,
  resolveColorToken: (token: string) => string
) {
  const layers = [
    {
      id: 'spawn-token-glow',
      radius: { minimum: 9, game: 12, maximum: 16 },
      color: '--palette-blue',
      opacity: 0.28,
      blur: 0.65
    },
    {
      id: 'spawn-token-fallback-outline',
      radius: { minimum: 6.5, game: 9, maximum: 12 },
      color: '--palette-navy',
      stroke: '--palette-blue',
      strokeWidth: 1.5
    },
    {
      id: 'spawn-token-fallback-body',
      radius: { minimum: 5, game: 7, maximum: 10 },
      color: '--palette-blue',
      stroke: '--palette-navy',
      strokeWidth: 1
    },
    {
      id: 'spawn-token-fallback-core',
      radius: { minimum: 3, game: 4, maximum: 5 },
      color: '--palette-orange'
    }
  ]

  layers.forEach((layer) => {
    map.addLayer({
      id: layer.id,
      type: 'circle',
      source: 'spawn-tokens',
      paint: {
        'circle-radius': createRadius(layer.radius),
        'circle-color': resolveColorToken(layer.color),
        ...(layer.opacity === undefined
          ? {}
          : { 'circle-opacity': layer.opacity }),
        ...(layer.blur === undefined ? {} : { 'circle-blur': layer.blur }),
        ...(layer.stroke === undefined
          ? {}
          : {
              'circle-stroke-color': resolveColorToken(layer.stroke),
              'circle-stroke-width': layer.strokeWidth
            })
      }
    })
  })
}
