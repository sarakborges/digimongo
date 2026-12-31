import { useCallback, useEffect, useMemo } from 'react'

import type { CapturedDigimon, DigimonEvolutionSelection } from '../../../Types'

import { useDigimonCollectionStore } from '@/stores/digimonCollection.store'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'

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
}

export function useGameCollection({
  collection,
  powerUpDigimon,
  updateDigimonNickname,
  decomposeDigimon,
  evolveDigimon
}: UseGameCollectionProps) {
  const selectedDigimonId = useDigimonCollectionStore(
    (state) => state.selectedDigimonId
  )
  const selectDigimon = useDigimonCollectionStore((state) => state.selectDigimon)
  const openDetails = useGameNavigationStore((state) => state.openDetails)
  const returnFromDetails = useGameNavigationStore(
    (state) => state.returnFromDetails
  )
  const reset = useDigimonCollectionStore((state) => state.reset)

  useEffect(() => () => reset(), [reset])

  const selectedDigimon = useMemo(
    () => collection.find((digimon) => digimon.id === selectedDigimonId),
    [collection, selectedDigimonId]
  )

  const handleOpenFromMap = useCallback(
    (digimonId: string) => {
      selectDigimon(digimonId)
      openDetails('map')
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

  const handleDecompose = useCallback(async (): Promise<boolean> => {
    if (!selectedDigimon) return false

    const succeeded = await decomposeDigimon(selectedDigimon.id)
    if (!succeeded) return false

    selectDigimon(null)
    returnFromDetails()
    return true
  }, [decomposeDigimon, returnFromDetails, selectDigimon, selectedDigimon])

  return {
    handleOpenFromMap,
    handleRename,
    handleTrain,
    handleEvolve,
    handleDecompose
  }
}
