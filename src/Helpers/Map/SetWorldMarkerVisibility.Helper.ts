import { WORLD_MARKER_LAYER_IDS } from './PlayerRangeAnimation.Constants'
import type { PlayerRangeAnimationState } from './PlayerRangeAnimation.Type'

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
