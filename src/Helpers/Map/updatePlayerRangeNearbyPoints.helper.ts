import type { PlayerRangeAnimationState } from './PlayerRangeAnimation.Type'
import { setWorldMarkerVisibility } from './SetWorldMarkerVisibility.Helper'

import type { Coordinates } from '@/Types/Index'

export function updatePlayerRangeNearbyPoints(
  state: PlayerRangeAnimationState,
  position: Coordinates
) {
  if (!state.canInteractWithWorld()) {
    setWorldMarkerVisibility(state, false)
    return
  }

  if (state.shouldUpdateNearbyPoints(position)) {
    state.nearbyPointsUpdatePending = true
    setWorldMarkerVisibility(state, false)

    void state
      .updateNearbyPoints(position)
      .then(() => {
        state.nearbyPointsUpdatePending = false

        if (!state.isDisposed() && state.canInteractWithWorld()) {
          setWorldMarkerVisibility(state, true)
        }
      })
      .catch((error: unknown) => {
        state.nearbyPointsUpdatePending = false
        console.error('Could not update nearby world markers.', error)
      })
    return
  }

  if (!state.nearbyPointsUpdatePending) {
    setWorldMarkerVisibility(state, true)
  }
}
