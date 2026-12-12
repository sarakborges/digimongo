import { useGameCaptureFlow } from '../Capture'
import { useGameWorld, useGameWorldInteractions } from '../World'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'
import { POINT_OF_INTEREST_COOLDOWN_MS } from '../../../Constants/Game.constants'

type UseGameWorldSessionProps = {
  profile: Parameters<typeof useGameWorld>[0]['profile']
  addDigimon: Parameters<typeof useGameCaptureFlow>[0]['addDigimon']
  addCaptureRewards: Parameters<
    typeof useGameCaptureFlow
  >[0]['addCaptureRewards']
  updateDigimonCity: Parameters<
    typeof useGameCaptureFlow
  >[0]['updateDigimonCity']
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
  addDigimon,
  addCaptureRewards,
  updateDigimonCity,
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
    addDigimon,
    addCaptureRewards,
    removeEncounter: map.removeEncounter,
    updateDigimonCity,
    onTransition,
    onClearEncounter: interactions.handleClearEncounter,
    onViewCapturedDigimon,
    onReturnToMap
  })

  const selectedSpecies = interactions.selectedEncounter
    ? DIGIMON_SPECIES[interactions.selectedEncounter.speciesId]
    : null
  const capturedSpecies = capture.lastCapturedDigimon
    ? DIGIMON_SPECIES[capture.lastCapturedDigimon.speciesId]
    : null

  return {
    ...interactions,
    ...map,
    ...capture,
    selectedSpecies,
    capturedSpecies
  }
}
