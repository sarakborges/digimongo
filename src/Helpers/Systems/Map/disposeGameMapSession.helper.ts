import type { GameMapSessionInitializationOptions } from './GameMapSessionInitializationOptions.type'
import type { GameMapSessionResources } from './GameMapSessionResources.type'

export function disposeGameMapSession(
  options: GameMapSessionInitializationOptions & GameMapSessionResources
) {
  options.sessionState.isDisposed = true
  options.worldSnapshotHandlerRef.current = null
  options.pendingWorldSnapshotRef.current = null
  options.poiMap.dispose()
  options.dungeonMap.dispose()
  options.sessionState.stopPlayerRangeAnimation?.()
  options.mapBearingRotation.cleanup()
  options.resizeObserver?.disconnect()
  options.map.remove()
  options.mapRef.current = null
  options.setMapReady(false)
  options.setPointsOfInterestReady(false)
}
