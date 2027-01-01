import type {
  DigimonEncounter,
  PointOfInterest,
  WorldSnapshot
} from '@/Types/Index'

import type { usePlayerLocation } from '@/Helpers/Systems/Player/Index'

export type UseGameWorldProps = {
  location: ReturnType<typeof usePlayerLocation>
  initialWorldSnapshot: WorldSnapshot | null
  onEncounterSelect: (encounter: DigimonEncounter) => void
  onPointOfInterestSelect: (point: PointOfInterest) => void
  onDungeonSelect: (dungeon: PointOfInterest) => void
}
