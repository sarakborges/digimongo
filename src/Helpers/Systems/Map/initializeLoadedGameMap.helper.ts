import type { GameMapSessionInitializationOptions } from './GameMapSessionInitializationOptions.Type'
import type { GameMapSessionResources } from './GameMapSessionResources.Type'
import { handleGameMapWorldSnapshot } from './HandleGameMapWorldSnapshot.Helper'
import { initializeGameMapLayers } from './InitializeGameMapLayers.Helper'
import { registerGameMapInteractions } from './RegisterGameMapInteractions.Helper'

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
