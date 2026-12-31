import { useCallback } from 'react'

import type { DigimonDetailsAction } from '@/Types'

import { useGameCollection } from '@/Helpers/Systems/Collection'

import { dispatchDigimonDetailsAction } from './dispatchDigimonDetailsAction.helper'

export function useDigimonDetailsAction() {
  const {
    handleTrain,
    handleEvolve,
    handleRename,
    handleDecompose
  } = useGameCollection()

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
