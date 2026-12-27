import type { GameMapSessionInitializationOptions } from './GameMapSessionInitializationOptions.type'
import type { GameMapSessionResources } from './GameMapSessionResources.type'
import { handleGameMapWorldSnapshot } from './handleGameMapWorldSnapshot.helper'
import { initializeGameMapLayers } from './initializeGameMapLayers.helper'
import { registerGameMapInteractions } from './registerGameMapInteractions.helper'

export function initializeLoadedGameMap(
  options: GameMapSessionInitializationOptions & GameMapSessionResources
) {
  const { map } = options

  for (const layer of map.getStyle().layers ?? []) {
    if (layer.type === 'symbol') {
      map.setLayoutProperty(layer.id, 'visibility', 'none')
    }
  }

  initializeGameMapLayers(map, options.initialPosition)

  options.worldSnapshotHandlerRef.current = (snapshot) =>
    handleGameMapWorldSnapshot(snapshot, options)

  const pendingSnapshot = options.pendingWorldSnapshotRef.current

  if (pendingSnapshot) {
    options.pendingWorldSnapshotRef.current = null
    void handleGameMapWorldSnapshot(pendingSnapshot, options)
  }

  registerGameMapInteractions(options)
}
