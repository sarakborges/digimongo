import { useRef, useState } from 'react'
import type { Map as MapLibreMap } from 'maplibre-gl'

import type { WorldSnapshot } from '@/Types/WorldSnapshot.Type'
import type { WorldSnapshotHandler } from './GameMapSessionState.Type'
import type { UseGameMapProps } from './UseGameMapProps.Type'
import { useApplyWorldSnapshot } from './UseApplyWorldSnapshot.Hook'
import { useGameMapSession } from './UseGameMapSession.Hook'

export function useGameMap({
  initialPosition,
  positionRef,
  tokensRef,
  canInteractWithWorld
}: UseGameMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const worldSnapshotHandlerRef = useRef<WorldSnapshotHandler | null>(null)
  const pendingWorldSnapshotRef = useRef<WorldSnapshot | null>(null)
  const [mapReady, setMapReady] = useState(false)
  const [pointsOfInterestReady, setPointsOfInterestReady] = useState(false)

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
