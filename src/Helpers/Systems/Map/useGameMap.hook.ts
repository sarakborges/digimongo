import { useRef, useState } from 'react'
import type { Map as MapLibreMap } from 'maplibre-gl'

import type { WorldSnapshot } from '../../../Types/WorldSnapshot.type'
import type { WorldSnapshotHandler } from './GameMapSessionState.type'
import type { UseGameMapProps } from './UseGameMapProps.type'
import { useApplyWorldSnapshot } from './useApplyWorldSnapshot.hook'
import { useGameMapCallbackRefs } from './useGameMapCallbackRefs.hook'
import { useGameMapSession } from './useGameMapSession.hook'

export function useGameMap({
  initialPosition,
  positionRef,
  tokensRef,
  canInteractWithWorld,
  onEncounterSelect,
  onPointOfInterestSelect,
  onDungeonSelect
}: UseGameMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const worldSnapshotHandlerRef = useRef<WorldSnapshotHandler | null>(null)
  const pendingWorldSnapshotRef = useRef<WorldSnapshot | null>(null)
  const [mapReady, setMapReady] = useState(false)
  const [pointsOfInterestReady, setPointsOfInterestReady] = useState(false)

  const callbackRefs = useGameMapCallbackRefs({
    onEncounterSelect,
    onPointOfInterestSelect,
    onDungeonSelect
  })
  const applyWorldSnapshot = useApplyWorldSnapshot(
    worldSnapshotHandlerRef,
    pendingWorldSnapshotRef
  )

  useGameMapSession({
    mapContainerRef,
    hasInitialPosition: initialPosition !== null,
    initialPosition,
    positionRef,
    tokensRef,
    canInteractWithWorld,
    ...callbackRefs,
    mapRef,
    worldSnapshotHandlerRef,
    pendingWorldSnapshotRef,
    setMapReady,
    setPointsOfInterestReady
  })

  return {
    mapContainerRef,
    mapRef,
    mapReady,
    pointsOfInterestReady,
    applyWorldSnapshot
  }
}
