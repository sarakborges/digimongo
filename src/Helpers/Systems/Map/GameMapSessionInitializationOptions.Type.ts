import type { Dispatch, MutableRefObject, SetStateAction } from 'react'

import type { WorldSnapshotHandler } from './GameMapSessionState.Type'
import type { Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates, DigimonEncounter } from '@/Types/Index'
import type { WorldSnapshot } from '@/Types/WorldSnapshot.Type'

export type GameMapSessionInitializationOptions = {
  mapContainer: HTMLDivElement
  initialPosition: Coordinates
  positionRef: MutableRefObject<Coordinates | null>
  tokensRef: MutableRefObject<DigimonEncounter[]>
  canInteractWithWorld: () => boolean
  mapRef: MutableRefObject<MapLibreMap | null>
  worldSnapshotHandlerRef: MutableRefObject<WorldSnapshotHandler | null>
  pendingWorldSnapshotRef: MutableRefObject<WorldSnapshot | null>
  setMapReady: Dispatch<SetStateAction<boolean>>
  setPointsOfInterestReady: Dispatch<SetStateAction<boolean>>
}
