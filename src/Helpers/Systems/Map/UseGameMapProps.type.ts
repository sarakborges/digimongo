import type { MutableRefObject } from 'react'

import type {
  Coordinates,
  DigimonEncounter,
  PointOfInterest
} from '../../../Types'

export type UseGameMapProps = {
  initialPosition: Coordinates | null
  positionRef: MutableRefObject<Coordinates | null>
  tokensRef: MutableRefObject<DigimonEncounter[]>
  canInteractWithWorld: () => boolean
  onEncounterSelect: (encounter: DigimonEncounter) => void
  onPointOfInterestSelect: (point: PointOfInterest) => void
  onDungeonSelect: (dungeon: PointOfInterest) => void
}
