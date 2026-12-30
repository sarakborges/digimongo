import type { GameNotification, WorldSnapshot } from '../../../Types'
import { useGameCaptureFlow } from '../Capture'
import type { usePlayerLocation } from '../Player'
import { useGameWorld, useGameWorldInteractions } from '../World'

type UseGameWorldSessionProps = {
  profile: Parameters<typeof useGameWorld>[0]['profile']
  location: ReturnType<typeof usePlayerLocation>
  initialWorldSnapshot: WorldSnapshot | null
  onTransition: () => void
  onReturnToMap: () => void
  onViewCapturedDigimon: (digimonId: string) => void
  notifyGameEvent: (notification: GameNotification) => void
}

export function useGameWorldSession({
  profile,
  location,
  initialWorldSnapshot,
  onTransition,
  onReturnToMap,
  onViewCapturedDigimon,
  notifyGameEvent
}: UseGameWorldSessionProps) {
  const interactions = useGameWorldInteractions({
    onTransition,
    notifyGameEvent
  })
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
    onTransition,
    onClearEncounter: interactions.handleClearEncounter,
    onViewCapturedDigimon,
    onReturnToMap
  })

  return {
    interactions,
    map,
    capture
  }
}
