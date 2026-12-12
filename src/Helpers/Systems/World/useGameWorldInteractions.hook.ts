import { useCallback, useState } from 'react'

import type {
  AccessPointInteractionResult,
  DigimonEncounter,
  PointOfInterest
} from '../../../Types'
import { collectPointOfInterestReward } from './collectPointOfInterestReward.helper'

type UseGameWorldInteractionsProps = {
  onTransition: () => void
}

export function useGameWorldInteractions({
  onTransition
}: UseGameWorldInteractionsProps) {
  const [selectedEncounter, setSelectedEncounter] =
    useState<DigimonEncounter | null>(null)
  const [selectedPointOfInterest, setSelectedPointOfInterest] =
    useState<PointOfInterest | null>(null)
  const [selectedDungeon, setSelectedDungeon] =
    useState<PointOfInterest | null>(null)

  const handlePointOfInterestSelect = useCallback(
    (point: PointOfInterest) => {
      setSelectedPointOfInterest(point)
      onTransition()
    },
    [onTransition]
  )

  const handleClosePointOfInterest = useCallback(() => {
    setSelectedPointOfInterest(null)
    onTransition()
  }, [onTransition])

  const handleDungeonSelect = useCallback(
    (dungeon: PointOfInterest) => {
      setSelectedDungeon(dungeon)
      onTransition()
    },
    [onTransition]
  )

  const handleCloseDungeon = useCallback(() => {
    setSelectedDungeon(null)
    onTransition()
  }, [onTransition])

  const handleEncounterSelect = useCallback(
    (encounter: DigimonEncounter) => {
      setSelectedEncounter(encounter)
      onTransition()
    },
    [onTransition]
  )

  const handleClearEncounter = useCallback(() => {
    setSelectedEncounter(null)
  }, [])

  const handleCollectPointOfInterestReward = useCallback(
    async (idempotencyKey: string): Promise<AccessPointInteractionResult> => {
      if (!selectedPointOfInterest) {
        throw new Error('No Access Point is selected.')
      }

      return collectPointOfInterestReward(
        selectedPointOfInterest.id,
        idempotencyKey
      )
    },
    [selectedPointOfInterest]
  )

  return {
    selectedEncounter,
    selectedPointOfInterest,
    selectedDungeon,
    handlePointOfInterestSelect,
    handleClosePointOfInterest,
    handleDungeonSelect,
    handleCloseDungeon,
    handleEncounterSelect,
    handleClearEncounter,
    handleCollectPointOfInterestReward
  }
}
