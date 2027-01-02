import { useState } from 'react'

import type { DigimonDecomposeDialogState } from './UseDigimonDecomposeDialog.Type'

import { useAsyncOperation } from '@/Helpers/Systems/AsyncOperation/Index'

export function useDigimonDecomposeDialog(
  onDecompose: () => Promise<boolean>
): DigimonDecomposeDialogState {
  const [decomposeOpen, setDecomposeOpen] = useState(false)
  const decomposeOperation = useAsyncOperation()

  const openDecompose = () => {
    decomposeOperation.reset()
    setDecomposeOpen(true)
  }

  const cancelDecompose = () => {
    decomposeOperation.reset()
    setDecomposeOpen(false)
  }

  const confirmDecompose = async () => {
    const succeeded = await decomposeOperation.run(onDecompose)

    if (succeeded) setDecomposeOpen(false)
  }

  const retryDecompose = async () => {
    const succeeded = await decomposeOperation.retry()

    if (succeeded) setDecomposeOpen(false)
  }

  return {
    decomposeOpen,
    openDecompose,
    cancelDecompose,
    confirmDecompose,
    retryDecompose,
    decomposeIsSaving: decomposeOperation.isRunning,
    decomposeHasError: decomposeOperation.hasError
  }
}
