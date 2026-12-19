import type {
  AccessPointInteractionResult,
  WorldSnapshot
} from '../../../Types'
import { useGameCaptureFlow } from '../Capture'
import type { usePlayerLocation } from '../Player'
import { useGameWorld, useGameWorldInteractions } from '../World'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'

type UseGameWorldSessionProps = {
  profile: Parameters<typeof useGameWorld>[0]['profile']
  location: ReturnType<typeof usePlayerLocation>
  initialWorldSnapshot: WorldSnapshot | null
  onTransition: () => void
  onReturnToMap: () => void
  onViewCapturedDigimon: (digimonId: string) => void
  notifyAccessPointRewards: (result: AccessPointInteractionResult) => void
}

export function useGameWorldSession({
  profile,
  location,
  initialWorldSnapshot,
  onTransition,
  onReturnToMap,
  onViewCapturedDigimon,
  notifyAccessPointRewards
}: UseGameWorldSessionProps) {
  const interactions = useGameWorldInteractions({
    onTransition,
    notifyAccessPointRewards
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

  const selectedSpecies = interactions.selectedEncounter
    ? DIGIMON_SPECIES[interactions.selectedEncounter.speciesId]
    : null
  const capturedSpeciesId =
    capture.lastCapturedDigimon?.speciesId ?? capture.pendingSpeciesId
  const capturedSpecies = capturedSpeciesId
    ? DIGIMON_SPECIES[capturedSpeciesId]
    : null

  return {
    ...interactions,
    ...map,
    ...capture,
    selectedSpecies,
    capturedSpecies
  }
}
