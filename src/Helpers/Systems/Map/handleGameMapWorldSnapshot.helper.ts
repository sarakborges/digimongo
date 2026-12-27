import type { GameMapSessionInitializationOptions } from './GameMapSessionInitializationOptions.type'
import type { GameMapSessionResources } from './GameMapSessionResources.type'
import { startGameMapRangeAnimation } from './startGameMapRangeAnimation.helper'

import type { WorldSnapshot } from '../../../Types/WorldSnapshot.type'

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
