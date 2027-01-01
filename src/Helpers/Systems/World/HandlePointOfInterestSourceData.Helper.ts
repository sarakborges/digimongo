import { applyPointOfInterestCooldowns } from './ApplyPointOfInterestCooldowns.Helper'
import type { PointOfInterestCooldownState } from './PointOfInterestCooldownState.Type'

export function handlePointOfInterestSourceData(
  state: PointOfInterestCooldownState,
  event: { sourceId?: string }
) {
  if (event.sourceId === 'pois' && state.map.isSourceLoaded('pois')) {
    applyPointOfInterestCooldowns(state)
  }
}
