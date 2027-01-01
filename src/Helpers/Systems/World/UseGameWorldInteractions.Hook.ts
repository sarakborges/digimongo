import { useSelectWorldEncounter } from './UseSelectWorldEncounter.Hook'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'
import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'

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
  const handleEncounterSelect = useSelectWorldEncounter(
    setSelectedEncounter,
    onTransition
  )

  return {
    handlePointOfInterestSelect: setSelectedPointOfInterest,
    handleDungeonSelect: setSelectedDungeon,
    handleEncounterSelect
  }
}
