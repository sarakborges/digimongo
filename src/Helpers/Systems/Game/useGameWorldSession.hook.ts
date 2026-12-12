import { useGameCaptureFlow } from '../Capture'
import { useGameWorld, useGameWorldInteractions } from '../World'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'
import { POINT_OF_INTEREST_COOLDOWN_MS } from '../../../Constants/Game.constants'

type UseGameWorldSessionProps = {
  profile: Parameters<typeof useGameWorld>[0]['profile']
  collectPointOfInterestReward: (
    pointId: string,
    duration: number
  ) => Promise<number | null>
  onTransition: () => void
  onReturnToMap: () => void
  onViewCapturedDigimon: (digimonId: string) => void
}

export function useGameWorldSession({
  profile,
  collectPointOfInterestReward,
  onTransition,
  onReturnToMap,
  onViewCapturedDigimon
}: UseGameWorldSessionProps) {
  const interactions = useGameWorldInteractions({
    profile,
    cooldownDurationMs: POINT_OF_INTEREST_COOLDOWN_MS,
    collectPointOfInterestReward,
    onTransition
  })
  const map = useGameWorld({
    profile,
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
