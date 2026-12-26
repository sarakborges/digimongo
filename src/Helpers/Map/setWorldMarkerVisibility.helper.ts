import type { PlayerRangeAnimationState } from './PlayerRangeAnimation.type'
import { WORLD_MARKER_LAYER_IDS } from './playerRangeAnimation.constants'

export function setWorldMarkerVisibility(
  state: PlayerRangeAnimationState,
  visible: boolean
) {
  WORLD_MARKER_LAYER_IDS.forEach((layerId) => {
    const shouldShow =
      visible && (!layerId.startsWith('dungeon-') || state.isDungeonMapReady())
    const visibility = shouldShow ? 'visible' : 'none'

    if (
      state.map.getLayer(layerId) &&
      state.map.getLayoutProperty(layerId, 'visibility') !== visibility
    ) {
      state.map.setLayoutProperty(layerId, 'visibility', visibility)
    }
  })
}
