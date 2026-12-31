import { useEffect } from 'react'

import { useWorldInteractionStore } from '@/stores/worldInteraction.store'

import type { CollectPointOfInterestRewardVariables, UseGameWorldInteractionsProps } from './GameWorldInteractions.type'
import { collectPointOfInterestReward } from './collectPointOfInterestReward.helper'
import { useClearWorldInteractionSelection } from './useClearWorldInteractionSelection.hook'
import { useCloseWorldInteractionSelection } from './useCloseWorldInteractionSelection.hook'
import { useCollectPointOfInterestReward } from './useCollectPointOfInterestReward.hook'
import { useSelectWorldEncounter } from './useSelectWorldEncounter.hook'
import { useWorldInteractionSelection } from './useWorldInteractionSelection.hook'
import { useMutation } from '@tanstack/react-query'

export function useGameWorldInteractions({
  onTransition,
  notifyGameEvent
}: UseGameWorldInteractionsProps) {
  const selectedPointOfInterest = useWorldInteractionStore(
    (state) => state.selectedPointOfInterest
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
  const reset = useWorldInteractionStore((state) => state.reset)
  const { mutateAsync: collectReward, isPending: isCollectingReward } =
    useMutation({
      mutationKey: ['player-cloud', 'access-point'],
      mutationFn: ({
        pointId,
        idempotencyKey
      }: CollectPointOfInterestRewardVariables) =>
        collectPointOfInterestReward(pointId, idempotencyKey)
    })

  useEffect(() => () => reset(), [reset])

  const handlePointOfInterestSelect = useWorldInteractionSelection(
    setSelectedPointOfInterest
  )
  const handleClosePointOfInterest = useCloseWorldInteractionSelection(
    setSelectedPointOfInterest,
    onTransition
  )
  const handleDungeonSelect = useWorldInteractionSelection(setSelectedDungeon)
  const handleCloseDungeon = useCloseWorldInteractionSelection(
    setSelectedDungeon,
    onTransition
  )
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
    isCollectingReward,
    handlePointOfInterestSelect,
    handleClosePointOfInterest,
    handleDungeonSelect,
    handleCloseDungeon,
    handleEncounterSelect,
    handleClearEncounter,
    handleCollectPointOfInterestReward
  }
}
