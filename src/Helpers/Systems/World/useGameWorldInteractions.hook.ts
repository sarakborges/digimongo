import { useGameNavigationStore } from '@/stores/gameNavigation.store'
import { useWorldInteractionStore } from '@/stores/worldInteraction.store'

import { useSelectWorldEncounter } from './useSelectWorldEncounter.hook'
import { useWorldInteractionSelection } from './useWorldInteractionSelection.hook'

export function useGameWorldInteractions() {
  const onTransition = useGameNavigationStore(
    (state) => state.triggerTransition
  )
  const setSelectedEncounter = useWorldInteractionStore(
    (state) => state.setSelectedEncounter
  )
  const setSelectedPointOfInterest = useWorldInteractionStore(
    (state) => state.setSelectedPointOfInterest
  )
  const setSelectedDungeon = useWorldInteractionStore(
    (state) => state.setSelectedDungeon
  )
  const handlePointOfInterestSelect = useWorldInteractionSelection(
    setSelectedPointOfInterest
  )
  const handleDungeonSelect = useWorldInteractionSelection(setSelectedDungeon)
  const handleEncounterSelect = useSelectWorldEncounter(
    setSelectedEncounter,
    onTransition
  )
  return {
    handlePointOfInterestSelect,
    handleDungeonSelect,
    handleEncounterSelect,
  }
}
