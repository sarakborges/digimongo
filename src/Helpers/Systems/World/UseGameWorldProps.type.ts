import type {
  DigimonEncounter,
  PointOfInterest,
  WorldSnapshot
} from '../../../Types'
import type { usePlayerLocation } from '../Player'

export type UseGameWorldProps = {
  location: ReturnType<typeof usePlayerLocation>
  initialWorldSnapshot: WorldSnapshot | null
  onEncounterSelect: (encounter: DigimonEncounter) => void
  onPointOfInterestSelect: (point: PointOfInterest) => void
  onDungeonSelect: (dungeon: PointOfInterest) => void
}
