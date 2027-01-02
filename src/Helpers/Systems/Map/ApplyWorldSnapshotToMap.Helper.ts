import type { MutableRefObject } from 'react'

import type { WorldSnapshotHandler } from './GameMapSessionState.Type'

import type { WorldSnapshot } from '@/Types/WorldSnapshot.Type'

export function applyWorldSnapshotToMap(
  snapshot: WorldSnapshot,
  handler: WorldSnapshotHandler | null,
  pendingSnapshotRef: MutableRefObject<WorldSnapshot | null>
) {
  if (handler) {
    void handler(snapshot).catch((error: unknown) => {
      console.error('Could not apply the world snapshot.', error)
    })
    return
  }

  pendingSnapshotRef.current = snapshot
}
