import { useCallback, useEffect, useMemo } from 'react'

import { usePlayerCollection } from './UsePlayerCollection.Hook'
import { useDigimonCollectionStore } from '@/Stores/DigimonCollection.Store'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'

import type { DigimonEvolutionSelection } from '@/Types/Index'

export function useGameCollection() {
  const {
    collection,
    powerUpDigimon,
    updateDigimonNickname,
    decomposeDigimon,
    evolveDigimon
  } = usePlayerCollection()
  const selectedDigimonId = useDigimonCollectionStore(
    (state) => state.selectedDigimonId
  )
  const selectDigimon = useDigimonCollectionStore(
    (state) => state.selectDigimon
  )
  const returnFromDetails = useGameNavigationStore(
    (state) => state.returnFromDetails
  )
  const reset = useDigimonCollectionStore((state) => state.reset)

  useEffect(() => () => reset(), [reset])

  const selectedDigimon = useMemo(
    () => collection.find((digimon) => digimon.id === selectedDigimonId),
    [collection, selectedDigimonId]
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
    handleRename,
    handleTrain,
    handleEvolve,
    handleDecompose
  }
}
