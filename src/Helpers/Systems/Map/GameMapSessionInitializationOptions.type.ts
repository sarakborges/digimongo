import type { Dispatch, MutableRefObject, SetStateAction } from 'react'

import type { WorldSnapshotHandler } from './GameMapSessionState.Type'
import type { Map as MapLibreMap } from 'maplibre-gl'

import type {
  Coordinates,
  DigimonEncounter,
  PointOfInterest
} from '@/Types/Index'
import type { WorldSnapshot } from '@/Types/WorldSnapshot.Type'

export type GameMapSessionInitializationOptions = {
  mapContainer: HTMLDivElement
  initialPosition: Coordinates
  positionRef: MutableRefObject<Coordinates | null>
  tokensRef: MutableRefObject<DigimonEncounter[]>
  canInteractWithWorld: () => boolean
  onEncounterSelectRef: MutableRefObject<(encounter: DigimonEncounter) => void>
  onPointOfInterestSelectRef: MutableRefObject<(point: PointOfInterest) => void>
  onDungeonSelectRef: MutableRefObject<(dungeon: PointOfInterest) => void>
  mapRef: MutableRefObject<MapLibreMap | null>
  worldSnapshotHandlerRef: MutableRefObject<WorldSnapshotHandler | null>
  pendingWorldSnapshotRef: MutableRefObject<WorldSnapshot | null>
  setMapReady: Dispatch<SetStateAction<boolean>>
  setPointsOfInterestReady: Dispatch<SetStateAction<boolean>>
}
