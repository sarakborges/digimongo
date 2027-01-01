import type { WorldSnapshot } from '@/Types/Index'

import { useGameCaptureFlow } from '@/Helpers/Systems/Capture/Index'
import type { usePlayerLocation } from '@/Helpers/Systems/Player/UsePlayerLocation.Hook'
import {
  useGameWorld,
  useGameWorldInteractions
} from '@/Helpers/Systems/World/Index'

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
