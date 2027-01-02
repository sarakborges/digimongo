import { useCallback } from 'react'
import type { MutableRefObject } from 'react'

import { applyWorldSnapshotToMap } from './ApplyWorldSnapshotToMap.Helper'
import type { WorldSnapshotHandler } from './GameMapSessionState.Type'

import type { WorldSnapshot } from '@/Types/WorldSnapshot.Type'

export function useApplyWorldSnapshot(
  handlerRef: MutableRefObject<WorldSnapshotHandler | null>,
  pendingSnapshotRef: MutableRefObject<WorldSnapshot | null>
) {
  return useCallback(
    (snapshot: WorldSnapshot) =>
      applyWorldSnapshotToMap(snapshot, handlerRef.current, pendingSnapshotRef),
    [handlerRef, pendingSnapshotRef]
  )
}
