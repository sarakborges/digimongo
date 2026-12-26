import { useCallback } from 'react'

import type { WorldSnapshot } from '../../../Types/WorldSnapshot.type'

export function useWorldSnapshotHandler(
  applyWorldSnapshot: (snapshot: WorldSnapshot) => void,
  syncSpawnInstances: (instances: WorldSnapshot['spawns']) => void
) {
  return useCallback(
    (snapshot: WorldSnapshot) => {
      applyWorldSnapshot(snapshot)
      syncSpawnInstances(snapshot.spawns)
    },
    [applyWorldSnapshot, syncSpawnInstances]
  )
}
