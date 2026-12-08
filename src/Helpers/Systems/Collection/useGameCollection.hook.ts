import { useCallback, useMemo, useState } from 'react'

import type { CapturedDigimon } from '../../../Types'

import { DIGIMON_TRAINING_LEVEL_STEP } from '../../../Constants/Progression.constants'

import { getDigimonTrainingCost } from '../../Digimon'

type UseGameCollectionProps = {
  collection: CapturedDigimon[]
  updateDigimonLevel: (digimonId: string, level: number) => boolean
  updateDigimonNickname: (digimonId: string, nickname: string) => boolean
  removeDigimon: (digimonId: string) => boolean
  addSpeciesCode: (speciesId: string) => boolean
  spendTrainingResources: (
    speciesId: string,
    cost: { digitalEnergy: number; speciesCode: number }
  ) => boolean
  openDetails: (destination: 'map' | 'collection') => void
  onAfterDecompose: () => void
}

export function useGameCollection({
  collection,
  updateDigimonLevel,
  updateDigimonNickname,
  removeDigimon,
  addSpeciesCode,
  spendTrainingResources,
  openDetails,
  onAfterDecompose
}: UseGameCollectionProps) {
  const [selectedDigimonId, setSelectedDigimonId] = useState<string | null>(null)
  const [visibleDigimonIds, setVisibleDigimonIds] = useState<string[]>([])

  const selectedDigimon = useMemo(
    () => collection.find((digimon) => digimon.id === selectedDigimonId),
    [collection, selectedDigimonId]
  )
  const selectedIndex = visibleDigimonIds.indexOf(selectedDigimonId ?? '')
  const previousDigimonId =
    selectedIndex > 0 ? visibleDigimonIds[selectedIndex - 1] : null
  const nextDigimonId =
    selectedIndex >= 0 && selectedIndex < visibleDigimonIds.length - 1
      ? visibleDigimonIds[selectedIndex + 1]
      : null
  const previousDigimon = collection.find(
    (digimon) => digimon.id === previousDigimonId
  )
  const nextDigimon = collection.find(
    (digimon) => digimon.id === nextDigimonId
  )

  const handleVisibleIdsChange = useCallback((ids: string[]) => {
    setVisibleDigimonIds((currentIds) =>
      currentIds.length === ids.length &&
      currentIds.every((id, index) => id === ids[index])
        ? currentIds
        : ids
    )
  }, [])

  const handleOpenFromMap = useCallback(
    (digimonId: string) => {
      setSelectedDigimonId(digimonId)
      openDetails('map')
    },
    [openDetails]
  )

  const handleOpenFromCollection = useCallback(
    (digimon: CapturedDigimon) => {
      setSelectedDigimonId(digimon.id)
      openDetails('collection')
    },
    [openDetails]
  )

  const handleRename = useCallback(
    (digimonId: string, nickname: string) => {
      updateDigimonNickname(digimonId, nickname)
    },
    [updateDigimonNickname]
  )

  const handleTrain = useCallback(() => {
    if (!selectedDigimon) {
      return
    }

    const currentLevel = selectedDigimon.level ?? 1
    const trainingCost = getDigimonTrainingCost(currentLevel)

    if (!trainingCost) {
      return
    }

    const nextLevel = currentLevel + DIGIMON_TRAINING_LEVEL_STEP

    if (!updateDigimonLevel(selectedDigimon.id, nextLevel)) {
      return
    }

    if (!spendTrainingResources(selectedDigimon.speciesId, trainingCost)) {
      updateDigimonLevel(selectedDigimon.id, currentLevel)
    }
  }, [selectedDigimon, spendTrainingResources, updateDigimonLevel])

  const handleNavigate = useCallback(
    (direction: -1 | 1) => {
      if (selectedIndex < 0) {
        return
      }

      const nextId = visibleDigimonIds[selectedIndex + direction]

      if (nextId) {
        setSelectedDigimonId(nextId)
      }
    },
    [selectedIndex, visibleDigimonIds]
  )

  const handleDecompose = useCallback(() => {
    if (!selectedDigimon) {
      return
    }

    if (removeDigimon(selectedDigimon.id)) {
      addSpeciesCode(selectedDigimon.speciesId)
    }

    setSelectedDigimonId(null)
    onAfterDecompose()
  }, [addSpeciesCode, onAfterDecompose, removeDigimon, selectedDigimon])

  return {
    selectedDigimon,
    previousDigimon,
    nextDigimon,
    selectedIndex,
    visibleCount: visibleDigimonIds.length,
    handleVisibleIdsChange,
    handleOpenFromMap,
    handleOpenFromCollection,
    handleRename,
    handleTrain,
    handleNavigate,
    handleDecompose
  }
}
