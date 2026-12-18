import { useCallback, useState } from 'react'

import { useMutation } from '@tanstack/react-query'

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
  const { mutateAsync: collectReward } = useMutation({
    mutationKey: ['player-cloud', 'access-point'],
    mutationFn: ({
      pointId,
      idempotencyKey
    }: {
      pointId: string
      idempotencyKey: string
    }) => collectPointOfInterestReward(pointId, idempotencyKey),
    retry: false
  })

  const handlePointOfInterestSelect = useCallback((point: PointOfInterest) => {
    setSelectedPointOfInterest(point)
  }, [])

  const handleClosePointOfInterest = useCallback(() => {
    setSelectedPointOfInterest(null)
    onTransition()
  }, [onTransition])

  const handleDungeonSelect = useCallback((dungeon: PointOfInterest) => {
    setSelectedDungeon(dungeon)
  }, [])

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

      return collectReward({
        pointId: selectedPointOfInterest.id,
        idempotencyKey
      })
    },
    [collectReward, selectedPointOfInterest]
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
