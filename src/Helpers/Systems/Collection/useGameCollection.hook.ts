import { useCallback, useMemo, useState } from 'react'

import type {
  CapturedDigimon,
  DigimonEvolutionSelection
} from '../../../Types'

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
  const [selectedDigimonId, setSelectedDigimonId] = useState<string | null>(
    null
  )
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
      if (nextId) setSelectedDigimonId(nextId)
    },
    [selectedIndex, visibleDigimonIds]
  )

  const handleDecompose = useCallback(async (): Promise<boolean> => {
    if (!selectedDigimon) return false

    const succeeded = await decomposeDigimon(selectedDigimon.id)
    if (!succeeded) return false

    setSelectedDigimonId(null)
    onAfterDecompose()
    return true
  }, [decomposeDigimon, onAfterDecompose, selectedDigimon])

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
    handleEvolve,
    handleNavigate,
    handleDecompose
  }
}
