import type { GameMapSessionInitializationOptions } from './GameMapSessionInitializationOptions.Type'
import type { GameMapSessionResources } from './GameMapSessionResources.Type'
import { startGameMapRangeAnimation } from './StartGameMapRangeAnimation.Helper'

import type { WorldSnapshot } from '@/Types/WorldSnapshot.Type'

export async function handleGameMapWorldSnapshot(
  snapshot: WorldSnapshot,
  options: GameMapSessionInitializationOptions & GameMapSessionResources
) {
  await Promise.all([
    options.poiMap.load(snapshot.accessPoints),
    options.dungeonMap.load(snapshot.dungeons)
  ])

  if (options.sessionState.isDisposed) return

  options.sessionState.dungeonMapReady = true
  startGameMapRangeAnimation({
    state: options.sessionState,
    map: options.map,
    initialPosition: options.initialPosition,
    positionRef: options.positionRef,
    canInteractWithWorld: options.canInteractWithWorld,
    poiMap: options.poiMap,
    dungeonMap: options.dungeonMap
  })
  options.setPointsOfInterestReady(true)
}
