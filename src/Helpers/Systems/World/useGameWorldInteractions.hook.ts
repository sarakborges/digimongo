import { useCallback, useState } from 'react'

import type {
  AccessPointInteractionResult,
  DigimonEncounter,
  GameNotification,
  PointOfInterest
} from '../../../Types'
import { collectPointOfInterestReward } from './collectPointOfInterestReward.helper'
import { useMutation } from '@tanstack/react-query'

type UseGameWorldInteractionsProps = {
  onTransition: () => void
  notifyGameEvent: (notification: GameNotification) => void
}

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
      }: {
        pointId: string
        idempotencyKey: string
      }) => collectPointOfInterestReward(pointId, idempotencyKey)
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

      const result = await collectReward({
        pointId: selectedPointOfInterest.id,
        idempotencyKey
      })
      notifyGameEvent({ type: 'access-point-rewards', result })

      return result
    },
    [collectReward, notifyGameEvent, selectedPointOfInterest]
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
