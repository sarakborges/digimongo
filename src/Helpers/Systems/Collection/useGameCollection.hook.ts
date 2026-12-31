import { useCallback, useEffect, useMemo } from 'react'

import type { CapturedDigimon, DigimonEvolutionSelection } from '../../../Types'

import { useDigimonCollectionStore } from '@/stores/digimonCollection.store'

type UseGameCollectionProps = {
  collection: CapturedDigimon[]
  powerUpDigimon: (digimonId: string) => Promise<boolean>
  updateDigimonNickname: (
    digimonId: string,
    nickname: string
  ) => Promise<boolean>
  decomposeDigimon: (digimonId: string) => Promise<boolean>
  evolveDigimon: (
    digimonId: string,
    patternId: string,
    composition: DigimonEvolutionSelection[]
  ) => Promise<boolean>
  openDetails: (destination: 'map' | 'collection') => void
  onAfterDecompose: () => void
}

export function useGameCollection({
  collection,
  powerUpDigimon,
  updateDigimonNickname,
  decomposeDigimon,
  evolveDigimon,
  openDetails,
  onAfterDecompose
}: UseGameCollectionProps) {
  const selectedDigimonId = useDigimonCollectionStore(
    (state) => state.selectedDigimonId
  )
  const visibleDigimonIds = useDigimonCollectionStore(
    (state) => state.visibleDigimonIds
  )
  const selectDigimon = useDigimonCollectionStore((state) => state.selectDigimon)
  const reset = useDigimonCollectionStore((state) => state.reset)

  useEffect(() => () => reset(), [reset])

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
  const nextDigimon = collection.find((digimon) => digimon.id === nextDigimonId)

  const handleOpenFromMap = useCallback(
    (digimonId: string) => {
      selectDigimon(digimonId)
      openDetails('map')
    },
    [openDetails, selectDigimon]
  )

  const handleOpenFromCollection = useCallback(
    (digimon: CapturedDigimon) => {
      selectDigimon(digimon.id)
      openDetails('collection')
    },
    [openDetails, selectDigimon]
  )

  const handleRename = useCallback(
    (digimonId: string, nickname: string) =>
      updateDigimonNickname(digimonId, nickname),
    [updateDigimonNickname]
  )

  const handleTrain = useCallback(async (): Promise<boolean> => {
    if (!selectedDigimon) return false

    return powerUpDigimon(selectedDigimon.id)
  }, [powerUpDigimon, selectedDigimon])

  const handleEvolve = useCallback(
    (patternId: string, composition: DigimonEvolutionSelection[]) => {
      if (!selectedDigimon) return Promise.resolve(false)
      return evolveDigimon(selectedDigimon.id, patternId, composition)
    },
    [evolveDigimon, selectedDigimon]
  )

  const handleNavigate = useCallback(
    (direction: -1 | 1) => {
      if (selectedIndex < 0) return

      const nextId = visibleDigimonIds[selectedIndex + direction]
      if (nextId) selectDigimon(nextId)
    },
    [selectedIndex, selectDigimon, visibleDigimonIds]
  )

  const handleDecompose = useCallback(async (): Promise<boolean> => {
    if (!selectedDigimon) return false

    const succeeded = await decomposeDigimon(selectedDigimon.id)
    if (!succeeded) return false

    selectDigimon(null)
    onAfterDecompose()
    return true
  }, [decomposeDigimon, onAfterDecompose, selectDigimon, selectedDigimon])

  return {
    selectedDigimon,
    previousDigimon,
    nextDigimon,
    selectedIndex,
    visibleCount: visibleDigimonIds.length,
    handleOpenFromMap,
    handleOpenFromCollection,
    handleRename,
    handleTrain,
    handleEvolve,
    handleNavigate,
    handleDecompose
  }
}
