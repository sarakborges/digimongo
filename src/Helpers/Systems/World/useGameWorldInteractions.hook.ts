import { useState } from 'react'

import type { DigimonEncounter, PointOfInterest } from '../../../Types'
import type {
  CollectPointOfInterestRewardVariables,
  UseGameWorldInteractionsProps
} from './GameWorldInteractions.type'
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
  const [selectedEncounter, setSelectedEncounter] =
    useState<DigimonEncounter | null>(null)
  const [selectedPointOfInterest, setSelectedPointOfInterest] =
    useState<PointOfInterest | null>(null)
  const [selectedDungeon, setSelectedDungeon] =
    useState<PointOfInterest | null>(null)
  const { mutateAsync: collectReward, isPending: isCollectingReward } =
    useMutation({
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
    selectedEncounter,
    selectedPointOfInterest,
    selectedDungeon,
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
