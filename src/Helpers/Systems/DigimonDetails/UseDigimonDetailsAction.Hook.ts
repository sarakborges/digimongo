import { useCallback } from 'react'

import { dispatchDigimonDetailsAction } from './DispatchDigimonDetailsAction.Helper'

import type { DigimonDetailsAction } from '@/Types/Index'

import { useGameCollection } from '@/Helpers/Systems/Collection/Index'

export function useDigimonDetailsAction() {
  const { handleTrain, handleEvolve, handleRename, handleDecompose } =
    useGameCollection()

  return useCallback(
    (action: DigimonDetailsAction) =>
      dispatchDigimonDetailsAction(
        action,
        handleTrain,
        handleEvolve,
        handleRename,
        handleDecompose
      ),
    [handleTrain, handleEvolve, handleRename, handleDecompose]
  )
}
