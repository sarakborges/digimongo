import type { StartGameMapRangeAnimationOptions } from './GameMapSessionState.Type'

import { startPlayerRangeAnimation } from '@/Helpers/Map/Index'

export function startGameMapRangeAnimation({
  state,
  map,
  initialPosition,
  positionRef,
  canInteractWithWorld,
  poiMap,
  dungeonMap
}: StartGameMapRangeAnimationOptions) {
  if (state.rangeAnimationStarted || state.isDisposed) return

  state.rangeAnimationStarted = true
  state.stopPlayerRangeAnimation = startPlayerRangeAnimation({
    map,
    initialPosition,
    positionRef,
    isDisposed: () => state.isDisposed,
    canInteractWithWorld,
    isDungeonMapReady: () => state.dungeonMapReady,
    shouldUpdateNearbyPoints: (position) =>
      poiMap.shouldUpdate(position) || dungeonMap.shouldUpdate(position),
    updateNearbyPoints: async (position) => {
      await Promise.all([
        poiMap.updateVisiblePointOfInterests(position),
        dungeonMap.updateVisibleDungeons(position)
      ])
    }
  })
}
