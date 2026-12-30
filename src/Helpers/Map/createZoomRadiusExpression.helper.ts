import type { ExpressionSpecification } from 'maplibre-gl'

import {
  GAME_ZOOM,
  MAP_MAX_ZOOM,
  MAP_MIN_ZOOM
} from '../../Constants/Game.constants'

export function createZoomRadiusExpression({
  minimum,
  game,
  maximum
}: {
  minimum: number
  game: number
  maximum: number
}): ExpressionSpecification {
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
