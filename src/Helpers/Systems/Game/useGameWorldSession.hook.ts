import type { WorldSnapshot } from '../../../Types'
import { useGameCaptureFlow } from '../Capture'
import type { usePlayerLocation } from '../Player'
import { useGameWorld, useGameWorldInteractions } from '../World'

type UseGameWorldSessionProps = {
  profile: Parameters<typeof useGameWorld>[0]['profile']
  location: ReturnType<typeof usePlayerLocation>
  initialWorldSnapshot: WorldSnapshot | null
}

export function useGameWorldSession({
  profile,
  location,
  initialWorldSnapshot,
}: UseGameWorldSessionProps) {
  const interactions = useGameWorldInteractions()
  const map = useGameWorld({
    profile,
    location,
    initialWorldSnapshot,
    onEncounterSelect: interactions.handleEncounterSelect,
    onPointOfInterestSelect: interactions.handlePointOfInterestSelect,
    onDungeonSelect: interactions.handleDungeonSelect
  })
  const capture = useGameCaptureFlow({
    removeEncounter: map.removeEncounter,
    onClearEncounter: interactions.handleClearEncounter,
  })

  return {
    interactions,
    map,
    capture
  }
}
