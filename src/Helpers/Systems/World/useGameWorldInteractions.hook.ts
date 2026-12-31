import { useMutation } from '@tanstack/react-query'

import { useGameNotificationsStore } from '@/stores/gameNotifications.store'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'
import { useWorldInteractionStore } from '@/stores/worldInteraction.store'

import type { CollectPointOfInterestRewardVariables } from './GameWorldInteractions.type'
import { collectPointOfInterestReward } from './collectPointOfInterestReward.helper'
import { useClearWorldInteractionSelection } from './useClearWorldInteractionSelection.hook'
import { useCollectPointOfInterestReward } from './useCollectPointOfInterestReward.hook'
import { useSelectWorldEncounter } from './useSelectWorldEncounter.hook'
import { useWorldInteractionSelection } from './useWorldInteractionSelection.hook'

export function useGameWorldInteractions() {
  const onTransition = useGameNavigationStore(
    (state) => state.triggerTransition
  )
  const selectedPointOfInterest = useWorldInteractionStore(
    (state) => state.selectedPointOfInterest
  )
  const notifyGameEvent = useGameNotificationsStore(
    (state) => state.notifyGameEvent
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
  const { mutateAsync: collectReward } = useMutation({
    mutationKey: ['player-cloud', 'access-point'],
    mutationFn: ({
      pointId,
      idempotencyKey
    }: CollectPointOfInterestRewardVariables) =>
      collectPointOfInterestReward(pointId, idempotencyKey)
  })

  const handlePointOfInterestSelect = useWorldInteractionSelection(
    setSelectedPointOfInterest
  )
  const handleDungeonSelect = useWorldInteractionSelection(setSelectedDungeon)
  const handleEncounterSelect = useSelectWorldEncounter(
    setSelectedEncounter,
    onTransition
  )
  const handleClearEncounter =
    useClearWorldInteractionSelection(setSelectedEncounter)
  const handleCollectPointOfInterestReward = useCollectPointOfInterestReward(
    selectedPointOfInterest,
    collectReward,
    notifyGameEvent
  )

  return {
    handlePointOfInterestSelect,
    handleDungeonSelect,
    handleEncounterSelect,
    handleClearEncounter,
    handleCollectPointOfInterestReward
  }
}
