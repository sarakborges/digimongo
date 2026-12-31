import type { WorldSnapshot } from '../../../Types'
import { useGameCaptureFlow } from '../Capture'
import type { usePlayerLocation } from '../Player/UsePlayerLocation.Hook'
import { useGameWorld, useGameWorldInteractions } from '../World'

type UseGameWorldSessionProps = {
  location: ReturnType<typeof usePlayerLocation>
  initialWorldSnapshot: WorldSnapshot | null
}

export function useGameWorldSession({
  location,
  initialWorldSnapshot
}: UseGameWorldSessionProps) {
  const interactions = useGameWorldInteractions()
  const map = useGameWorld({
    location,
    initialWorldSnapshot,
    onEncounterSelect: interactions.handleEncounterSelect,
    onPointOfInterestSelect: interactions.handlePointOfInterestSelect,
    onDungeonSelect: interactions.handleDungeonSelect
  })
  const capture = useGameCaptureFlow({
    removeEncounter: map.removeEncounter
  })

  return {
    map,
    capture
  }
}
