import type { Map as MapLibreMap } from 'maplibre-gl'

import {
  GAME_ZOOM,
  MAP_MAX_ZOOM,
  MAP_MIN_ZOOM
} from '../../Constants/Game.constants'

const PLAYER_MARKER_SIZE = 116
const PLAYER_MARKER_RADIUS = 38

export function addPlayerProfileMarker(
  map: MapLibreMap,
  resolveColorToken: (token: string) => string
) {
  const markerCanvas = document.createElement('canvas')
  markerCanvas.width = PLAYER_MARKER_SIZE
  markerCanvas.height = PLAYER_MARKER_SIZE
  const context = markerCanvas.getContext('2d')

  if (!context) {
    return
  }

  context.fillStyle = resolveColorToken('--palette-blue')
  context.beginPath()
  context.arc(
    PLAYER_MARKER_SIZE / 2,
    PLAYER_MARKER_SIZE / 2,
    PLAYER_MARKER_RADIUS,
    0,
    Math.PI * 2
  )
  context.shadowColor = 'rgba(8, 26, 53, 0.28)'
  context.shadowBlur = 14
  context.shadowOffsetY = 5
  context.fill()
  context.shadowColor = 'rgba(8, 117, 201, 0.16)'
  context.shadowOffsetY = 0
  context.fill()
  context.shadowColor = 'transparent'
  context.shadowBlur = 0
  context.fill()

  const userIcon = new Path2D(
    'M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3 0 498.7 13.3 512 29.7 512h388.6c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3h-91.4z'
  )

  context.save()
  context.translate(
    (PLAYER_MARKER_SIZE - 32) / 2,
    (PLAYER_MARKER_SIZE - (32 * 512) / 448) / 2
  )
  context.scale(32 / 448, 32 / 448)
  context.fillStyle = resolveColorToken('--palette-white')
  context.fill(userIcon)
  context.restore()

  map.addImage(
    'player-profile-marker',
    context.getImageData(0, 0, PLAYER_MARKER_SIZE, PLAYER_MARKER_SIZE),
    { pixelRatio: 2 }
  )

  map.addLayer({
    id: 'player-position-marker',
    type: 'symbol',
    source: 'player-position',
    layout: {
      'icon-image': 'player-profile-marker',
      'icon-size': [
        'interpolate',
        ['linear'],
        ['zoom'],
        MAP_MIN_ZOOM,
        0.75,
        GAME_ZOOM,
        1,
        MAP_MAX_ZOOM,
        1.35
      ],
      'icon-anchor': 'center',
      'icon-allow-overlap': true,
      'icon-ignore-placement': true,
      'icon-padding': 0,
      'icon-rotation-alignment': 'viewport',
      'icon-pitch-alignment': 'viewport'
    }
  })
}
