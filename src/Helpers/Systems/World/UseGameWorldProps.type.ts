import type {
  DigimonEncounter,
  PlayerProfile,
  PointOfInterest,
  WorldSnapshot
} from '../../../Types'
import type { usePlayerLocation } from '../Player'

export type UseGameWorldProps = {
  profile: PlayerProfile | null
  location: ReturnType<typeof usePlayerLocation>
  initialWorldSnapshot: WorldSnapshot | null
  onEncounterSelect: (encounter: DigimonEncounter) => void
  onPointOfInterestSelect: (point: PointOfInterest) => void
  onDungeonSelect: (dungeon: PointOfInterest) => void
}
