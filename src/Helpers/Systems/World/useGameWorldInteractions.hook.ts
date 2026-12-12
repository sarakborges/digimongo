import { useCallback, useState } from 'react'

import type {
  DigimonEncounter,
  PlayerProfile,
  PointOfInterest
} from '../../../Types'

type UseGameWorldInteractionsProps = {
  profile: PlayerProfile | null
  collectPointOfInterestReward: (
    pointId: string,
    idempotencyKey: string
  ) => Promise<number | null>
  onTransition: () => void
}

export function useGameWorldInteractions({
  profile,
  collectPointOfInterestReward,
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
      const cooldownUntil =
        profile?.pointOfInterestCooldowns?.[point.id] ?? undefined

      setSelectedPointOfInterest({
        ...point,
        ...(cooldownUntil ? { cooldownUntil } : {})
      })
      onTransition()
    },
    [onTransition, profile?.pointOfInterestCooldowns]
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
    async (idempotencyKey: string) => {
      if (!selectedPointOfInterest) return null

      const pointId = selectedPointOfInterest.id
      const cooldownUntil = await collectPointOfInterestReward(
        pointId,
        idempotencyKey
      )

      if (cooldownUntil) {
        setSelectedPointOfInterest((current) =>
          current?.id === pointId ? { ...current, cooldownUntil } : current
        )
      }

      return cooldownUntil
    },
    [collectPointOfInterestReward, selectedPointOfInterest]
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
