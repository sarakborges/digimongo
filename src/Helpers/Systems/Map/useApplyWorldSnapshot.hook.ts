import { useCallback } from 'react'
import type { MutableRefObject } from 'react'

import type { WorldSnapshotHandler } from './GameMapSessionState.type'
import { applyWorldSnapshotToMap } from './applyWorldSnapshotToMap.helper'

import type { WorldSnapshot } from '../../../Types/WorldSnapshot.type'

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
