import type { PointOfInterestCooldownState } from './PointOfInterestCooldownState.type'
import { applyPointOfInterestCooldowns } from './applyPointOfInterestCooldowns.helper'

export function handlePointOfInterestSourceData(
  state: PointOfInterestCooldownState,
  event: { sourceId?: string }
) {
  if (event.sourceId === 'pois' && state.map.isSourceLoaded('pois')) {
    applyPointOfInterestCooldowns(state)
  }
}
